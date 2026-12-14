import 'package:flutter/material.dart';
import 'package:webisport_design/webisport_design.dart';

class ScoreCard extends StatelessWidget {
  const ScoreCard({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Container(color: colors.surface, child: Text('Score', style: TextStyle(color: colors.onSurface)));
  }
}
