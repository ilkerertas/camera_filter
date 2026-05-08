import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'screens/banuba_camera_screen.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setSystemUIOverlayStyle(SystemUiOverlayStyle.light);
  SystemChrome.setPreferredOrientations([DeviceOrientation.portraitUp]);
  runApp(const CameraFilterApp());
}

class CameraFilterApp extends StatelessWidget {
  const CameraFilterApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Camera Filter',
      debugShowCheckedModeBanner: false,
      theme: ThemeData.dark().copyWith(
        scaffoldBackgroundColor: Colors.black,
      ),
      home: const BanubaCameraScreen(),
    );
  }
}
