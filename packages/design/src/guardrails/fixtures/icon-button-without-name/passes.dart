import 'package:flutter/material.dart';
import 'package:material_symbols_icons/symbols.dart';

Widget close(VoidCallback onClose) => IconButton(icon: const Icon(Symbols.close), tooltip: 'Fermer la fiche', onPressed: onClose);
