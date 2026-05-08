import 'package:flutter/material.dart';

class BanubaEffect {
  final String name;
  // Boş string = efektsiz (ham kamera)
  // Dolu string = effects/<klasör_adı>
  final String path;
  final IconData icon;
  final Color color;
  final String description;

  const BanubaEffect({
    required this.name,
    required this.path,
    required this.icon,
    required this.color,
    this.description = '',
  });
}

// ─── Mevcut efektler (assets/effects/ altında gerçek dosyaları olan) ──────────

// Sadece assets/effects/ altında gerçek dosyası olan efektler buraya girer.
const List<BanubaEffect> kBanubaEffects = [
  BanubaEffect(
    name: 'Normal',
    path: '',
    icon: Icons.do_not_disturb_alt_rounded,
    color: Colors.grey,
    description: 'Efektsiz',
  ),
  BanubaEffect(
    // Retro 80s arka plan — yüz segmentasyonu ile arka planı değiştirir
    name: '80s',
    path: 'effects/80s',
    icon: Icons.movie_filter_rounded,
    color: Color(0xFF6A1B9A),
    description: 'Retro arka plan',
  ),
  BanubaEffect(
    // Cilt yumuşatma + güzellik makyajı
    name: 'TouchUp',
    path: 'effects/TouchUp',
    icon: Icons.auto_awesome,
    color: Color(0xFFE91E63),
    description: 'Cilt düzeltme',
  ),
];

// ─── Yeni efekt nasıl eklenir ─────────────────────────────────────────────────
// 1. https://docs.banuba.com/far-sdk/overview/effect_pack adresinden efekti indir
// 2. assets/effects/<EfektAdı>/ klasörüne kopyala
// 3. pubspec.yaml'a ekle:  - assets/effects/<EfektAdı>/
// 4. Buradaki listeye BanubaEffect satırı ekle
// 5. `pod install && flutter run` çalıştır
