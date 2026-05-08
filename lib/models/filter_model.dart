import 'dart:ui';

class FilterPreset {
  final String name;
  final List<double> matrix;

  const FilterPreset({required this.name, required this.matrix});

  ColorFilter get colorFilter => ColorFilter.matrix(matrix);
}

// Color matrix format: 4x5 row-major
// new_R = m[0]*R  + m[1]*G  + m[2]*B  + m[3]*A  + m[4]
// new_G = m[5]*R  + m[6]*G  + m[7]*B  + m[8]*A  + m[9]
// new_B = m[10]*R + m[11]*G + m[12]*B + m[13]*A + m[14]
// new_A = m[15]*R + m[16]*G + m[17]*B + m[18]*A + m[19]
// (values 0-255 range for R,G,B,A; offsets also 0-255)

const List<FilterPreset> kFilters = [
  FilterPreset(
    name: 'Normal',
    matrix: [
      1, 0, 0, 0, 0,
      0, 1, 0, 0, 0,
      0, 0, 1, 0, 0,
      0, 0, 0, 1, 0,
    ],
  ),
  FilterPreset(
    // High contrast, saturated blues & greens
    name: 'Clarendon',
    matrix: [
      1.2,  0,    0,    0, -20,
      0,    1.35, 0,    0, -25,
      0,    0,    1.55, 0, -40,
      0,    0,    0,    1,   0,
    ],
  ),
  FilterPreset(
    // Desaturated grayscale with slight lift
    name: 'Moon',
    matrix: [
      0.21, 0.72, 0.07, 0, 8,
      0.21, 0.72, 0.07, 0, 8,
      0.21, 0.72, 0.07, 0, 8,
      0,    0,    0,    1, 0,
    ],
  ),
  FilterPreset(
    // Classic warm brown tone
    name: 'Sepia',
    matrix: [
      0.393, 0.769, 0.189, 0, 0,
      0.349, 0.686, 0.168, 0, 0,
      0.272, 0.534, 0.131, 0, 0,
      0,     0,     0,     1, 0,
    ],
  ),
  FilterPreset(
    // Warm orange/red, boost reds, reduce blues
    name: 'Juno',
    matrix: [
      1.25, 0,    0,    0,  15,
      0,    1.05, 0,    0,   5,
      0,    0,    0.75, 0, -20,
      0,    0,    0,    1,   0,
    ],
  ),
  FilterPreset(
    // Cool blue tones
    name: 'Hudson',
    matrix: [
      0.85, 0,    0,    0,  -8,
      0,    0.95, 0,    0,   5,
      0,    0,    1.25, 0,  20,
      0,    0,    0,    1,   0,
    ],
  ),
  FilterPreset(
    // Washed out vintage, soft fade
    name: 'Gingham',
    matrix: [
      0.9, 0,   0,   0, 28,
      0,   0.9, 0,   0, 20,
      0,   0,   0.8, 0, 15,
      0,   0,   0,   1,  0,
    ],
  ),
  FilterPreset(
    // Warm vintage with slight fade
    name: 'Valencia',
    matrix: [
      1.1,  0,    0,    0, 18,
      0,    0.95, 0,    0, 12,
      0,    0,    0.82, 0,  8,
      0,    0,    0,    1,  0,
    ],
  ),
  FilterPreset(
    // Light and airy, slightly blue
    name: 'Lark',
    matrix: [
      1.05, 0,    0,    0,  8,
      0,    1.1,  0,    0, 12,
      0,    0,    1.18, 0, 18,
      0,    0,    0,    1,  0,
    ],
  ),
  FilterPreset(
    // Bright contrast: warm highlights, cool shadows
    name: 'Slumber',
    matrix: [
      1.0,  0.1,  0,    0, 10,
      0,    0.9,  0.05, 0,  5,
      0.05, 0,    0.85, 0,  8,
      0,    0,    0,    1,  0,
    ],
  ),
  FilterPreset(
    // Faded matte look
    name: 'Fade',
    matrix: [
      0.7, 0,   0,   0, 50,
      0,   0.7, 0,   0, 50,
      0,   0,   0.7, 0, 50,
      0,   0,   0,   1,  0,
    ],
  ),
  FilterPreset(
    // High contrast dramatic
    name: 'Drama',
    matrix: [
      1.4, 0,   0,   0, -40,
      0,   1.2, 0,   0, -25,
      0,   0,   1.1, 0, -15,
      0,   0,   0,   1,   0,
    ],
  ),
];
