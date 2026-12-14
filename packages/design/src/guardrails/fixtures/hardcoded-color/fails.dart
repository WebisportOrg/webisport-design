import 'package:flutter/material.dart';

class ScoreCard extends StatelessWidget {
  const ScoreCard({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(color: const Color(0xFF004AAD), child: const Text('Score', style: TextStyle(color: Colors.white)));
  }
}
