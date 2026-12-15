import 'package:flutter/material.dart';

ThemeData clubTheme(ThemeData base, Color clubColor) =>
    base.copyWith(colorScheme: base.colorScheme.copyWith(primary: clubColor));
