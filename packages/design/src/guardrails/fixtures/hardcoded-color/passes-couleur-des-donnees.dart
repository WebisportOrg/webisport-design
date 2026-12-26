import 'package:flutter/material.dart';
import 'package:webisport_design/webisport_design.dart';

/// La couleur vient des données du Club : elle se lit, elle ne s'écrit pas.
class SectorTag extends StatelessWidget {
  const SectorTag({super.key, required this.label, this.color});

  final String label;
  final Color? color;

  @override
  Widget build(BuildContext context) {
    final fill = color;
    return ColoredBox(
      color: fill ?? WsTokens.background,
      child: Text(label, style: TextStyle(color: fill == null ? WsTokens.text : tagInk(fill))),
    );
  }
}
