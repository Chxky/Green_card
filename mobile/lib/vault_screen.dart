import 'package:flutter/material.dart';
import 'qr_screen.dart';

class VaultScreen extends StatelessWidget {
  const VaultScreen({super.key});

  final List<Map<String, String>> credentials = const [
    {
      "id": "1",
      "type": "National ID",
      "issuer": "Civil Registry Department",
      "title": "Digital ID Card",
      "date": "2026-06-23",
      "status": "Active"
    },
    {
      "id": "2",
      "type": "Driver's Licence",
      "issuer": "CVID",
      "title": "Class 4 Professional",
      "date": "2025-01-10",
      "status": "Active"
    },
    {
      "id": "3",
      "type": "Academic",
      "issuer": "ZIMSEC",
      "title": "A-Level Certificate",
      "date": "2020-11-15",
      "status": "Active"
    }
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('My Credential Vault', style: TextStyle(color: Color(0xFFFFB300), fontWeight: FontWeight.bold)),
        actions: [
          IconButton(
            icon: const Icon(Icons.sync, color: Colors.white),
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Syncing with national ledger...')),
              );
            },
          )
        ],
      ),
      body: ListView.builder(
        padding: const EdgeInsets.all(16.0),
        itemCount: credentials.length,
        itemBuilder: (context, index) {
          final cred = credentials[index];
          return Card(
            color: const Color(0xFF1e293b),
            margin: const EdgeInsets.only(bottom: 16.0),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
            child: ListTile(
              contentPadding: const EdgeInsets.all(16.0),
              leading: Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFB300).withOpacity(0.2),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: const Icon(Icons.badge, color: Color(0xFFFFB300)),
              ),
              title: Text(cred['title']!, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
              subtitle: Padding(
                padding: const EdgeInsets.only(top: 8.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        const Icon(Icons.check_circle, size: 12, color: Color(0xFFFFB300)),
                        const SizedBox(width: 4),
                        Text(cred['issuer']!, style: const TextStyle(color: Colors.grey)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text('Issued: ${cred['date']}', style: const TextStyle(color: Colors.grey, fontSize: 12)),
                  ],
                ),
              ),
              trailing: ElevatedButton(
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFFFFB300),
                  foregroundColor: Colors.black,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                ),
                onPressed: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (context) => QRScreen(credentialTitle: cred['title']!),
                    ),
                  );
                },
                child: const Text('Share'),
              ),
            ),
          );
        },
      ),
    );
  }
}
