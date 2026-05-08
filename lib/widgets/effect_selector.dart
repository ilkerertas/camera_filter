import 'package:flutter/material.dart';
import '../models/banuba_effect.dart';

class EffectSelector extends StatelessWidget {
  final List<BanubaEffect> effects;
  final int selectedIndex;
  final ValueChanged<int> onEffectSelected;

  const EffectSelector({
    super.key,
    required this.effects,
    required this.selectedIndex,
    required this.onEffectSelected,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 112,
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Colors.transparent, Colors.black54],
        ),
      ),
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 12),
        itemCount: effects.length,
        itemBuilder: (context, index) {
          final isSelected = index == selectedIndex;
          final effect = effects[index];
          return _EffectItem(
            effect: effect,
            isSelected: isSelected,
            onTap: () => onEffectSelected(index),
          );
        },
      ),
    );
  }
}

class _EffectItem extends StatelessWidget {
  final BanubaEffect effect;
  final bool isSelected;
  final VoidCallback onTap;

  const _EffectItem({
    required this.effect,
    required this.isSelected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 8),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            AnimatedContainer(
              duration: const Duration(milliseconds: 200),
              width: isSelected ? 64 : 54,
              height: isSelected ? 64 : 54,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: effect.color.withAlpha(isSelected ? 220 : 100),
                border: Border.all(
                  color: isSelected ? Colors.white : Colors.white38,
                  width: isSelected ? 2.5 : 1.5,
                ),
                boxShadow: isSelected
                    ? [
                        BoxShadow(
                          color: effect.color.withAlpha(120),
                          blurRadius: 10,
                          spreadRadius: 2,
                        ),
                      ]
                    : null,
              ),
              child: Icon(
                effect.icon,
                color: Colors.white,
                size: isSelected ? 28 : 24,
              ),
            ),
            const SizedBox(height: 5),
            Text(
              effect.name,
              style: TextStyle(
                color: isSelected ? Colors.white : Colors.white54,
                fontSize: 10,
                fontWeight:
                    isSelected ? FontWeight.w700 : FontWeight.normal,
                letterSpacing: 0.3,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
