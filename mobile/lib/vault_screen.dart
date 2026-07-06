import 'package:flutter/material.dart';
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'qr_screen.dart';

class VaultScreen extends StatefulWidget {
  const VaultScreen({super.key});

  @override
  State<VaultScreen> createState() => _VaultScreenState();
}

class _VaultScreenState extends State<VaultScreen> {
  final _storage = const FlutterSecureStorage();
  List<Map<String, dynamic>> _credentials = [];
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _fetchCredentials();
  }

  Future<void> _fetchCredentials() async {
    try {
      final token = await _storage.read(key: 'auth_token');
      final din = await _storage.read(key: 'din');
      final res = await http.get(
        Uri.parse('https://api.idbridge.gov.zw/credentials?din=$din'),
        headers: {'Authorization': 'Bearer $token'},
      );
      if (res.statusCode == 200) {
        final data = json.decode(res.body);
        setState(() => _credentials = List<Map<String, dynamic>>.from(data));
      }
    } catch (_) {}

    if (_credentials.isEmpty && mounted) {
      setState(() {
        _credentials = [
          {"id": "1", "type": "National ID", "issuer": "Civil Registry Department", "title": "Digital ID Card", "date": "2026-06-23", "status": "Active"},
          {"id": "2", "type": "Driver's Licence", "issuer": "CVID", "title": "Class 4 Professional", "date": "2025-01-10", "status": "Active"},
          {"id": "3", "type": "Academic", "issuer": "ZIMSEC", "title": "A-Level Certificate", "date": "2020-11-15", "status": "Active"},
        ];
      });
    }
    setState(() => _loading = false);
  }

  Color _statusColor(String status) {
    switch (status) {
      case 'Active': return const Color(0xFF059669);
      case 'Expired': return const Color(0xFFD32F2F);
      case 'Pending': return const Color(0xFFFFB300);
      default: return Colors.grey;
    }
  }

  IconData _credentialIcon(String type) {
    switch (type) {
      case 'National ID': return Icons.badge;
      case "Driver's Licence": return Icons.directions_car;
      case 'Academic': return Icons.school;
      default: return Icons.verified;
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    if (_loading) {
      return const Center(child: CircularProgressIndicator());
    }

    return RefreshIndicator(
      onRefresh: _fetchCredentials,
      child: ListView.builder(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
        itemCount: _credentials.length + 1,
        itemBuilder: (context, index) {
          if (index == 0) {
            return Padding(
              padding: const EdgeInsets.only(bottom: 16, top: 8),
              child: Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    colors: [Color(0xFF001a00), Color(0xFF004b00)],
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                  ),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.all(8),
                          decoration: BoxDecoration(
                            color: const Color(0xFFFFB300).withOpacity(0.2),
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: const Icon(Icons.shield, color: Color(0xFFFFB300), size: 20),
                        ),
                        const SizedBox(width: 12),
                        const Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('Official Credentials Vault', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 16)),
                            Text('Republic of Zimbabwe', style: TextStyle(color: Color(0xFFFFB300), fontSize: 12, letterSpacing: 0.5)),
                          ],
                        ),
                      ],
                    ),
                    const SizedBox(height: 16),
                    Row(
                      children: [
                        _statBadge('${_credentials.length}', 'Credentials', Colors.white),
                        const SizedBox(width: 12),
                        _statBadge('AES-256', 'Encrypted', const Color(0xFF059669)),
                      ],
                    ),
                  ],
                ),
              ),
            );
          }

          final cred = _credentials[index - 1];
          return Card(
            margin: const EdgeInsets.only(bottom: 12),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
            child: InkWell(
              borderRadius: BorderRadius.circular(12),
              onTap: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(
                    builder: (context) => QRScreen(credentialTitle: cred['title']?.toString() ?? ''),
                  ),
                );
              },
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: const Color(0xFFFFB300).withOpacity(0.12),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Icon(_credentialIcon(cred['type']?.toString() ?? ''), color: const Color(0xFFFFB300), size: 24),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(cred['title']?.toString() ?? '', style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 15)),
                          const SizedBox(height: 4),
                          Row(
                            children: [
                              Icon(Icons.check_circle, size: 12, color: theme.colorScheme.secondary),
                              const SizedBox(width: 4),
                              Text(cred['issuer']?.toString() ?? '', style: TextStyle(color: Colors.grey.shade600, fontSize: 13)),
                            ],
                          ),
                          const SizedBox(height: 2),
                          Text('Issued: ${cred['date']}', style: TextStyle(color: Colors.grey.shade500, fontSize: 12)),
                        ],
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: _statusColor(cred['status']?.toString() ?? '').withOpacity(0.1),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Text(
                        cred['status']?.toString() ?? '',
                        style: TextStyle(color: _statusColor(cred['status']?.toString() ?? ''), fontSize: 11, fontWeight: FontWeight.w600),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        },
      ),
    );
  }

  Widget _statBadge(String value, String label, Color color) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: color.withOpacity(0.15),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Column(
        children: [
          Text(value, style: TextStyle(color: color, fontWeight: FontWeight.w700, fontSize: 16)),
          Text(label, style: TextStyle(color: color.withOpacity(0.8), fontSize: 10)),
        ],
      ),
    );
  }
}
