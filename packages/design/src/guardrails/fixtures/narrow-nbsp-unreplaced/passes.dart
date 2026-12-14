import 'package:intl/intl.dart';

String amount(num value) => NumberFormat.decimalPattern('fr').format(value).replaceAll('\u202F', '\u00A0');
