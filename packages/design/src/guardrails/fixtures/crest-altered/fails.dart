import 'package:flutter/material.dart';

Widget crest(String path) => Image.asset(path, semanticLabel: 'Écusson du club', color: Theme.of(context).colorScheme.surface);

Widget crestImage() => Image.asset('assets/crest.png', excludeFromSemantics: true, color: null);
