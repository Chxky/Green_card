import 'package:flutter/material.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  final _storage = const FlutterSecureStorage();

  Future<void> _logout() async {
    await _storage.deleteAll();
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Logged out successfully')),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Settings', style: TextStyle(color: Color(0xFFFFB300))),
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          const Card(
            color: Color(0xFF006400),
            child: ListTile(
              leading: CircleAvatar(
                backgroundColor: Color(0xFFFFB300),
                child: Icon(Icons.person, color: Colors.black),
              ),
              title: Text('Citizen Profile', style: TextStyle(color: Colors.white)),
              subtitle: Text('DIN: ZW-XXXXX', style: TextStyle(color: Colors.white70)),
            ),
          ),
          const SizedBox(height: 16),
          _settingTile(Icons.fingerprint, 'Biometric Authentication', 'Enable fingerprint to unlock app', onTap: () {}),
          _settingTile(Icons.language, 'Language', 'English (default)', onTap: () {}),
          _settingTile(Icons.notifications, 'Notification Preferences', 'Manage alert types', onTap: () {}),
          _settingTile(Icons.security, 'Privacy & Security', 'Manage data sharing preferences', onTap: () {}),
          _settingTile(Icons.info, 'About', 'Version 1.0.0 — Republic of Zimbabwe', onTap: () {}),
          const Divider(height: 32),
          ListTile(
            leading: const Icon(Icons.logout, color: Colors.red),
            title: const Text('Log Out', style: TextStyle(color: Colors.red)),
            onTap: _logout,
          ),
        ],
      ),
    );
  }

  Widget _settingTile(IconData icon, String title, String subtitle, {VoidCallback? onTap}) {
    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(icon),
        title: Text(title),
        subtitle: Text(subtitle, style: const TextStyle(fontSize: 12)),
        trailing: const Icon(Icons.chevron_right),
        onTap: onTap,
      ),
    );
  }
}
