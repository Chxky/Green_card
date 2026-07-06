import 'package:flutter/material.dart';

class NotificationsScreen extends StatelessWidget {
  const NotificationsScreen({super.key});

  final List<Map<String, String>> _alerts = const [
    {"type": "credential", "title": "New Credential Issued", "body": "ZIMSEC has issued your A-Level certificate.", "time": "2 hours ago", "icon": "badge"},
    {"type": "verification", "title": "Verification Requested", "body": "University of Zimbabwe verified your National ID.", "time": "1 day ago", "icon": "verified"},
    {"type": "subsidy", "title": "ZiG Subsidy Received", "body": "ZiG 350.00 food support has been disbursed.", "time": "3 days ago", "icon": "payments"},
    {"type": "fraud", "title": "Security Alert", "body": "Unusual verification attempt detected. Contact support if this wasn't you.", "time": "1 week ago", "icon": "warning"},
  ];

  IconData _iconForType(String type) {
    switch (type) {
      case 'credential':
        return Icons.badge;
      case 'verification':
        return Icons.verified;
      case 'subsidy':
        return Icons.payments;
      case 'fraud':
        return Icons.warning_amber;
      default:
        return Icons.notifications;
    }
  }

  Color _colorForType(String type) {
    switch (type) {
      case 'credential':
        return const Color(0xFF006400);
      case 'verification':
        return const Color(0xFFFFB300);
      case 'subsidy':
        return Colors.blue;
      case 'fraud':
        return Colors.red;
      default:
        return Colors.grey;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Alerts & Notifications', style: TextStyle(color: Color(0xFFFFB300))),
      ),
      body: _alerts.isEmpty
          ? const Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.notifications_off, size: 64, color: Colors.grey),
                  SizedBox(height: 16),
                  Text('No notifications', style: TextStyle(color: Colors.grey, fontSize: 18)),
                ],
              ),
            )
          : ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: _alerts.length,
              itemBuilder: (context, index) {
                final alert = _alerts[index];
                return Card(
                  margin: const EdgeInsets.only(bottom: 12),
                  child: ListTile(
                    leading: CircleAvatar(
                      backgroundColor: _colorForType(alert['type'] ?? '').withOpacity(0.2),
                      child: Icon(_iconForType(alert['type'] ?? ''), color: _colorForType(alert['type'] ?? '')),
                    ),
                    title: Text(alert['title'] ?? '', style: const TextStyle(fontWeight: FontWeight.bold)),
                    subtitle: Text(alert['body'] ?? ''),
                    trailing: Text(alert['time'] ?? '', style: const TextStyle(color: Colors.grey, fontSize: 12)),
                  ),
                );
              },
            ),
    );
  }
}
