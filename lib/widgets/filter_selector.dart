import 'package:flutter/material.dart';
import '../models/filter_model.dart';

class FilterSelector extends StatefulWidget {
  final List<FilterPreset> filters;
  final int selectedIndex;
  final ValueChanged<int> onFilterSelected;

  const FilterSelector({
    super.key,
    required this.filters,
    required this.selectedIndex,
    required this.onFilterSelected,
  });

  @override
  State<FilterSelector> createState() => _FilterSelectorState();
}

class _FilterSelectorState extends State<FilterSelector> {
  late final ScrollController _scrollController;

  @override
  void initState() {
    super.initState();
    _scrollController = ScrollController();
  }

  @override
  void dispose() {
    _scrollController.dispose();
    super.dispose();
  }

  @override
  void didUpdateWidget(FilterSelector oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.selectedIndex != widget.selectedIndex) {
      _scrollToSelected();
    }
  }

  void _scrollToSelected() {
    const itemWidth = 76.0;
    final offset = (widget.selectedIndex * itemWidth) -
        (MediaQueryData.fromView(View.of(context)).size.width / 2) +
        itemWidth / 2;
    _scrollController.animateTo(
      offset.clamp(0.0, _scrollController.position.maxScrollExtent),
      duration: const Duration(milliseconds: 300),
      curve: Curves.easeOut,
    );
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 110,
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Colors.transparent, Colors.black54],
        ),
      ),
      child: ListView.builder(
        controller: _scrollController,
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 12),
        itemCount: widget.filters.length,
        itemBuilder: (context, index) {
          final isSelected = index == widget.selectedIndex;
          final filter = widget.filters[index];
          return _FilterItem(
            filter: filter,
            isSelected: isSelected,
            onTap: () => widget.onFilterSelected(index),
          );
        },
      ),
    );
  }
}

class _FilterItem extends StatelessWidget {
  final FilterPreset filter;
  final bool isSelected;
  final VoidCallback onTap;

  const _FilterItem({
    required this.filter,
    required this.isSelected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 8),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            AnimatedContainer(
              duration: const Duration(milliseconds: 200),
              width: isSelected ? 62 : 54,
              height: isSelected ? 62 : 54,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(
                  color: isSelected ? Colors.white : Colors.white38,
                  width: isSelected ? 2.5 : 1.5,
                ),
                boxShadow: isSelected
                    ? [
                        BoxShadow(
                          color: Colors.white.withAlpha(77),
                          blurRadius: 8,
                          spreadRadius: 1,
                        )
                      ]
                    : null,
              ),
              child: ClipOval(
                child: ColorFiltered(
                  colorFilter: filter.colorFilter,
                  child: const _SampleScene(),
                ),
              ),
            ),
            const SizedBox(height: 5),
            Text(
              filter.name,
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

// Colorful test pattern so filter effects are clearly visible in preview bubbles
class _SampleScene extends StatelessWidget {
  const _SampleScene();

  @override
  Widget build(BuildContext context) {
    return CustomPaint(painter: _ScenePainter());
  }
}

class _ScenePainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    // Sky gradient (top half)
    final skyRect = Rect.fromLTWH(0, 0, size.width, size.height * 0.55);
    canvas.drawRect(
      skyRect,
      Paint()
        ..shader = const LinearGradient(
          colors: [Color(0xFF1A6BB5), Color(0xFF87CEEB)],
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
        ).createShader(skyRect),
    );

    // Ground (bottom half)
    canvas.drawRect(
      Rect.fromLTWH(0, size.height * 0.55, size.width, size.height * 0.45),
      Paint()..color = const Color(0xFF4CAF50),
    );

    // Sun
    canvas.drawCircle(
      Offset(size.width * 0.75, size.height * 0.22),
      size.width * 0.12,
      Paint()..color = const Color(0xFFFFF176),
    );

    // Simple house silhouette
    final housePaint = Paint()..color = const Color(0xFFE57373);
    canvas.drawRect(
      Rect.fromLTWH(
        size.width * 0.1,
        size.height * 0.4,
        size.width * 0.35,
        size.height * 0.2,
      ),
      housePaint,
    );
    // Roof
    final roofPath = Path()
      ..moveTo(size.width * 0.07, size.height * 0.4)
      ..lineTo(size.width * 0.275, size.height * 0.24)
      ..lineTo(size.width * 0.48, size.height * 0.4)
      ..close();
    canvas.drawPath(roofPath, Paint()..color = const Color(0xFFC62828));
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
