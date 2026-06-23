import 'package:flutter/material.dart';
import 'vault_screen.dart';

void main() {
  runApp(const GreenCardApp());
}

class GreenCardApp extends StatelessWidget {
  const GreenCardApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Green Card',
      theme: ThemeData(
        brightness: Brightness.light,
        primaryColor: const Color(0xFF006400), // Deep Independence Green
        scaffoldBackgroundColor: const Color(0xFFf8fafc),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF006400),
          foregroundColor: Colors.white,
          elevation: 0,
        ),
        bottomNavigationBarTheme: const BottomNavigationBarThemeData(
          selectedItemColor: Color(0xFFFFB300), // Gold
          unselectedItemColor: Colors.white54,
          backgroundColor: Color(0xFF006400),
        ),
      ),
      home: const MainNavigation(),
    );
  }
}

class MainNavigation extends StatefulWidget {
  const MainNavigation({super.key});

  @override
  State<MainNavigation> createState() => _MainNavigationState();
}

class _MainNavigationState extends State<MainNavigation> {
  int _currentIndex = 0;

  final List<Widget> _screens = [
    const VaultScreen(),
    const Center(child: Text("ZiG Subsidies (Coming Soon)", style: TextStyle(fontSize: 18, color: Colors.black87))),
    const Center(child: Text("Notifications (Coming Soon)", style: TextStyle(fontSize: 18, color: Colors.black87))),
    const Center(child: Text("Settings (Coming Soon)", style: TextStyle(fontSize: 18, color: Colors.black87))),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _screens[_currentIndex],
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _currentIndex,
        onTap: (index) => setState(() => _currentIndex = index),
        type: BottomNavigationBarType.fixed,
        items: const [
          BottomNavigationBarItem(icon: Icon(Icons.account_balance_wallet), label: 'Vault'),
          BottomNavigationBarItem(icon: Icon(Icons.monetization_on), label: 'Subsidies'),
          BottomNavigationBarItem(icon: Icon(Icons.notifications), label: 'Alerts'),
          BottomNavigationBarItem(icon: Icon(Icons.settings), label: 'Settings'),
        ],
      ),
    );
  }
}
