import 'dart:io';

import 'package:banuba_sdk/banuba_sdk.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:permission_handler/permission_handler.dart';

import '../constants.dart';
import '../models/banuba_effect.dart';
import '../widgets/effect_selector.dart';

class BanubaCameraScreen extends StatefulWidget {
  const BanubaCameraScreen({super.key});

  @override
  State<BanubaCameraScreen> createState() => _BanubaCameraScreenState();
}

class _BanubaCameraScreenState extends State<BanubaCameraScreen>
    with WidgetsBindingObserver {
  final _sdkManager = BanubaSdkManager();
  final _epWidget = EffectPlayerWidget(key: null);

  int _selectedEffectIndex = 0;
  bool _isInitialized = false;
  bool _isFrontCamera = false;
  bool _flashOn = false;
  String? _error;

  BanubaEffect get _currentEffect => kBanubaEffects[_selectedEffectIndex];

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    SystemChrome.setPreferredOrientations([DeviceOrientation.portraitUp]);
    _requestPermissionsAndInit();
  }

  Future<void> _requestPermissionsAndInit() async {
    final permissions = [Permission.camera, Permission.microphone];
    for (final p in permissions) {
      if (!await p.isGranted) {
        final status = await p.request();
        if (!status.isGranted) {
          setState(() => _error = 'Kamera ve mikrofon izni gereklidir.');
          return;
        }
      }
    }
    await _initBanuba();
  }

  Future<void> _initBanuba() async {
    try {
      await _sdkManager.initialize([], kBanubaClientToken, SeverityLevel.info);
      await _sdkManager.openCamera();

      // Platform view oluşturulduktan sonra bağla
      WidgetsBinding.instance.addPostFrameCallback((_) async {
        await _sdkManager.attachWidget(_epWidget.banubaId);
        await _sdkManager.startPlayer();
        if (mounted) setState(() => _isInitialized = true);
      });
    } catch (e) {
      if (mounted) {
        setState(
          () => _error =
              'Banuba SDK hatası:\n$e\n\nconstants.dart içindeki token\'ı güncelleyin.',
        );
      }
    }
  }

  Future<void> _selectEffect(int index) async {
    setState(() => _selectedEffectIndex = index);
    HapticFeedback.selectionClick();

    final effect = kBanubaEffects[index];
    try {
      if (effect.path.isEmpty) {
        await _sdkManager.unloadEffect();
      } else {
        await _sdkManager.loadEffect(effect.path, false);
      }
    } catch (e) {
      debugPrint('Efekt yüklenemedi: ${effect.path} → $e');
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              '"${effect.name}" efekti bulunamadı. '
              'assets/effects/${effect.path.split("/").last}/ klasörüne efekt dosyalarını ekleyin.',
            ),
            backgroundColor: Colors.red.shade800,
            duration: const Duration(seconds: 3),
          ),
        );
      }
    }
  }

  Future<void> _switchCamera() async {
    _isFrontCamera = !_isFrontCamera;
    // true = ön kamera, false = arka kamera
    await _sdkManager.setCameraFacing(_isFrontCamera);
    setState(() {});
  }

  Future<void> _toggleFlash() async {
    if (_isFrontCamera) return; // Flash sadece arka kamerada çalışır
    _flashOn = !_flashOn;
    await _sdkManager.enableFlashlight(_flashOn);
    setState(() {});
  }

  Future<void> _capturePhoto() async {
    HapticFeedback.lightImpact();
    try {
      // Geçici dosya yolu oluştur
      final tempDir = Directory.systemTemp;
      final filePath =
          '${tempDir.path}/banuba_photo_${DateTime.now().millisecondsSinceEpoch}.jpg';

      await _sdkManager.takePhoto(filePath, 1920, 1080);

      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Fotoğraf kaydedildi: $filePath'),
            backgroundColor: Colors.green.shade800,
            duration: const Duration(seconds: 3),
          ),
        );
      }
    } catch (e) {
      debugPrint('Fotoğraf çekme hatası: $e');
    }
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    switch (state) {
      case AppLifecycleState.resumed:
        _sdkManager.startPlayer();
      case AppLifecycleState.paused:
        _sdkManager.stopPlayer();
      default:
        break;
    }
  }

  @override
  void dispose() {
    _sdkManager.stopPlayer();
    _sdkManager.closeCamera();
    _sdkManager.deinitialize();
    WidgetsBinding.instance.removeObserver(this);
    SystemChrome.setPreferredOrientations(DeviceOrientation.values);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.black,
      body: Stack(
        fit: StackFit.expand,
        children: [
          // Banuba kamera önizlemesi — tam ekran
          _epWidget,

          // Hata durumu
          if (_error != null) _buildError(),

          // Yükleniyor
          if (!_isInitialized && _error == null)
            const Center(child: CircularProgressIndicator(color: Colors.white)),

          // Üst bar
          _buildTopBar(),

          // Alt bar
          _buildBottomBar(),
        ],
      ),
    );
  }

  Widget _buildError() {
    return Container(
      color: Colors.black87,
      child: Center(
        child: Padding(
          padding: const EdgeInsets.all(32),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(
                Icons.error_outline,
                color: Colors.redAccent,
                size: 56,
              ),
              const SizedBox(height: 16),
              Text(
                _error!,
                style: const TextStyle(color: Colors.white70, fontSize: 14),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 24),
              FilledButton.icon(
                onPressed: () {
                  setState(() => _error = null);
                  _requestPermissionsAndInit();
                },
                icon: const Icon(Icons.refresh),
                label: const Text('Tekrar Dene'),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildTopBar() {
    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            _IconBtn(
              icon: _flashOn ? Icons.flash_on_rounded : Icons.flash_off_rounded,
              onTap: _toggleFlash,
              active: _flashOn,
            ),
            AnimatedSwitcher(
              duration: const Duration(milliseconds: 200),
              child: Text(
                _currentEffect.name,
                key: ValueKey(_selectedEffectIndex),
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 16,
                  fontWeight: FontWeight.w600,
                  letterSpacing: 1.4,
                  shadows: [Shadow(blurRadius: 6, color: Colors.black54)],
                ),
              ),
            ),
            _IconBtn(
              icon: _isFrontCamera
                  ? Icons.camera_front_rounded
                  : Icons.camera_rear_rounded,
              onTap: _switchCamera,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildBottomBar() {
    return Positioned(
      bottom: 0,
      left: 0,
      right: 0,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Efekt seçici
          EffectSelector(
            effects: kBanubaEffects,
            selectedIndex: _selectedEffectIndex,
            onEffectSelected: _selectEffect,
          ),

          // Çekim butonu
          SafeArea(
            top: false,
            child: Padding(
              padding: const EdgeInsets.symmetric(vertical: 22),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                children: [
                  _IconBtn(icon: Icons.photo_library_outlined, onTap: () {}),
                  _CaptureButton(onTap: _capturePhoto),
                  _IconBtn(
                    icon: _selectedEffectIndex == 0
                        ? Icons.auto_fix_off_rounded
                        : Icons.auto_fix_high_rounded,
                    onTap: () => _selectEffect(0),
                    active: _selectedEffectIndex != 0,
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _IconBtn extends StatelessWidget {
  final IconData icon;
  final VoidCallback onTap;
  final bool active;

  const _IconBtn({
    required this.icon,
    required this.onTap,
    this.active = false,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 46,
        height: 46,
        decoration: BoxDecoration(
          color: active ? Colors.white24 : Colors.black26,
          shape: BoxShape.circle,
        ),
        child: Icon(icon, color: Colors.white, size: 22),
      ),
    );
  }
}

class _CaptureButton extends StatefulWidget {
  final VoidCallback onTap;
  const _CaptureButton({required this.onTap});

  @override
  State<_CaptureButton> createState() => _CaptureButtonState();
}

class _CaptureButtonState extends State<_CaptureButton>
    with SingleTickerProviderStateMixin {
  late final AnimationController _anim;
  late final Animation<double> _scale;

  @override
  void initState() {
    super.initState();
    _anim = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 110),
    );
    _scale = Tween<double>(
      begin: 1.0,
      end: 0.87,
    ).animate(CurvedAnimation(parent: _anim, curve: Curves.easeInOut));
  }

  @override
  void dispose() {
    _anim.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTapDown: (_) => _anim.forward(),
      onTapUp: (_) {
        _anim.reverse();
        widget.onTap();
      },
      onTapCancel: () => _anim.reverse(),
      child: ScaleTransition(
        scale: _scale,
        child: Container(
          width: 78,
          height: 78,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            border: Border.all(color: Colors.white, width: 3.5),
          ),
          child: Center(
            child: Container(
              width: 64,
              height: 64,
              decoration: const BoxDecoration(
                color: Colors.white,
                shape: BoxShape.circle,
              ),
            ),
          ),
        ),
      ),
    );
  }
}
