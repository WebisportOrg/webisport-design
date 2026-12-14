import 'package:flutter/material.dart';
import 'package:webisport_design/webisport_design.dart';

ThemeData errorTheme(ThemeData base, WsClubColors club) =>
    base.copyWith(inputDecorationTheme: InputDecorationTheme(errorStyle: TextStyle(color: club.accent)));

final scheme = WsErrorColors(error: club.accent);
