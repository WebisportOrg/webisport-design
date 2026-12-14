import 'package:intl/intl.dart';

String amount(num value) => NumberFormat.decimalPattern('fr').format(value);
