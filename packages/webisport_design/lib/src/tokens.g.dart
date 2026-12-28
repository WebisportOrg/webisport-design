// Généré par `pnpm design:tokens` depuis tokens/ (ADR 0006) : ne pas modifier à la main.
import 'package:flutter/animation.dart';
import 'package:flutter/painting.dart';

/// Les rôles de la Gamme Outils, communs à toutes les identités.
abstract final class WsTokens {
  /// Le fond de l’écran, sous le contenu.
  static const Color background = Color(0xFFEEF1F4);
  /// Le fond d’une Carte, d’un panneau, d’une table.
  static const Color surface = Color(0xFFFCFDFE);
  /// Le texte courant, sur fond clair.
  static const Color text = Color(0xFF15191E);
  /// Le texte secondaire.
  static const Color textMuted = Color(0xFF56616E);
  /// Le filet décoratif, séparateur.
  static const Color line = Color(0xFFDDE2E7);
  /// Le voile posé sous une Fenêtre ou un Panneau modal, sur l’écran rendu inerte.
  static const Color scrim = Color(0x8C15191E);
  /// Le voile clair posé sur le chrome sous un élément survolé.
  static const Color chromeVeil = Color(0x14FFFFFF);
  /// Le filet appuyé.
  static const Color lineStrong = Color(0xFFB9C2CC);
  /// La bordure d’un champ, d’une liste de choix, d’une case ou d’un bouton à contour.
  static const Color fieldBorder = Color(0xFF7A8796);
  /// L’anneau de focus : 2 px, décalé de 2 px, fixe, jamais pris au Thème du Club (ADR 0009).
  static const Color focus = Color(0xFF15191E);
  /// Le contre-anneau du focus, posé dans le décalage sous l’anneau : à eux deux, ils tiennent 3:1 sur toute couleur.
  static const Color focusBacking = Color(0xFFFFFFFF);
  /// La couleur de l’ombre dure.
  static const Color shadowColor = Color(0xFFAEB8C3);
  /// L’encre du succès, de l’argent reçu et de la présence (ADR 0015).
  static const Color success = Color(0xFF0F5F3A);
  /// Le lavis du succès.
  static const Color successTint = Color(0xFFC1F0D5);
  /// L’aplat du succès.
  static const Color successSolid = Color(0xFF139961);
  /// L’encre de ce qui est à traiter ou reste à encaisser (ADR 0015).
  static const Color warning = Color(0xFF7A4300);
  /// Le lavis de ce qui est à traiter.
  static const Color warningTint = Color(0xFFFFE4C0);
  /// L’aplat de ce qui est à traiter.
  static const Color warningSolid = Color(0xFFD37B00);
  /// L’encre de l’erreur, du retard, du refus et de l’absence (ADR 0015).
  static const Color error = Color(0xFF96184F);
  /// Le lavis de l’erreur.
  static const Color errorTint = Color(0xFFFFD4E9);
  /// L’aplat de l’erreur.
  static const Color errorSolid = Color(0xFFAD2762);
  /// L’encre de ce qui est à venir ou programmé (ADR 0015).
  static const Color upcoming = Color(0xFF0A5872);
  /// Le lavis de ce qui est à venir.
  static const Color upcomingTint = Color(0xFFBFE9F9);
  /// L’aplat de ce qui est à venir.
  static const Color upcomingSolid = Color(0xFF1191B7);
  /// L’encre de l’app et du paiement en ligne (ADR 0015).
  static const Color online = Color(0xFF662493);
  /// Le lavis de l’app et du paiement en ligne.
  static const Color onlineTint = Color(0xFFF1D6FE);
  /// L’aplat de l’app et du paiement en ligne.
  static const Color onlineSolid = Color(0xFF8D49C8);
  /// L’encre de la teinte de classement bleue (ADR 0015).
  static const Color tagBlue = Color(0xFF0B5177);
  /// Le fond de la teinte de classement bleue.
  static const Color tagBlueTint = Color(0xFFD9EFFB);
  /// L’encre de la teinte de classement indigo (ADR 0015).
  static const Color tagIndigo = Color(0xFF4C3796);
  /// Le fond de la teinte de classement indigo.
  static const Color tagIndigoTint = Color(0xFFE8E2FB);
  /// L’encre de la teinte de classement bleu canard (ADR 0015).
  static const Color tagTeal = Color(0xFF0B5A5E);
  /// Le fond de la teinte de classement bleu canard.
  static const Color tagTealTint = Color(0xFFD3F0F1);
  /// L’encre de la teinte de classement sable (ADR 0015).
  static const Color tagSand = Color(0xFF654029);
  /// Le fond de la teinte de classement sable.
  static const Color tagSandTint = Color(0xFFEEE4DC);
  /// Fjalla One, en capitales par le style (Signature 1).
  static const String fontDisplay = 'packages/webisport_design/Fjalla One';
  /// DM Sans, la police du texte.
  static const String fontText = 'packages/webisport_design/DM Sans';
  /// La graisse courante.
  static const FontWeight fontWeightRegular = FontWeight.w400;
  /// La graisse appuyée de DM Sans.
  static const FontWeight fontWeightSemibold = FontWeight.w600;
  /// La graisse grasse de DM Sans.
  static const FontWeight fontWeightBold = FontWeight.w700;
  /// Fjalla One 44 px, l’Affiche d’un écran.
  static const double fontSizeDisplay = 44;
  /// Fjalla One 30 px.
  static const double fontSizeTitle1 = 30;
  /// Fjalla One 22 px.
  static const double fontSizeTitle2 = 22;
  /// Fjalla One 19 px.
  static const double fontSizeTitle3 = 19;
  /// Fjalla One 13 px, en capitales par le style.
  static const double fontSizeLabel = 13;
  /// DM Sans 16 px.
  static const double fontSizeBody = 16;
  /// DM Sans 14 px.
  static const double fontSizeBodyDense = 14;
  /// DM Sans 14 px, le texte d’une Table.
  static const double fontSizeTable = 14;
  /// DM Sans 13 px, le minimum du corps dans le tableau de bord (ADR 0005).
  static const double fontSizeDetail = 13;
  /// DM Sans 12 px, réservé aux légendes (ADR 0005).
  static const double fontSizeCaption = 12;
  /// Interligne de font-size-display.
  static const double lineHeightDisplay = 48;
  /// Interligne de font-size-title-1.
  static const double lineHeightTitle1 = 36;
  /// Interligne de font-size-title-2.
  static const double lineHeightTitle2 = 28;
  /// Interligne de font-size-title-3.
  static const double lineHeightTitle3 = 24;
  /// Interligne de font-size-label.
  static const double lineHeightLabel = 16;
  /// Interligne de font-size-body.
  static const double lineHeightBody = 24;
  /// Interligne de font-size-body-dense.
  static const double lineHeightBodyDense = 20;
  /// Interligne de font-size-table.
  static const double lineHeightTable = 20;
  /// Interligne de font-size-detail.
  static const double lineHeightDetail = 18;
  /// Interligne de font-size-caption.
  static const double lineHeightCaption = 16;
  /// La cible tactile minimale des apps (ADR 0009).
  static const double targetTouch = 48;
  /// La cible minimale du tableau de bord et de Webigestion (ADR 0009).
  static const double targetPointer = 24;
  /// La hauteur d'un contrôle du web : Bouton, Champ, Liste de choix, Puce de filtre.
  static const double controlHeight = 40;
  /// La hauteur d'un contrôle compact du web : Barre de filtres, ligne de Table.
  static const double controlHeightCompact = 32;
  /// L’espacement de 2 px, sur la base de 4 (ADR 0005).
  static const double space2 = 2;
  /// L’espacement de 4 px, sur la base de 4 (ADR 0005).
  static const double space4 = 4;
  /// L’espacement de 8 px, sur la base de 4 (ADR 0005).
  static const double space8 = 8;
  /// L’espacement de 12 px, sur la base de 4 (ADR 0005).
  static const double space12 = 12;
  /// L’espacement de 16 px, sur la base de 4 (ADR 0005).
  static const double space16 = 16;
  /// L’espacement de 24 px, sur la base de 4 (ADR 0005).
  static const double space24 = 24;
  /// L’espacement de 32 px, sur la base de 4 (ADR 0005).
  static const double space32 = 32;
  /// L’espacement de 48 px, sur la base de 4 (ADR 0005).
  static const double space48 = 48;
  /// Le rayon des contrôles.
  static const double radiusControl = 4;
  /// Le rayon des Cartes et panneaux.
  static const double radiusCard = 8;
  /// Le coin du contenu sur le chrome (Signature 3).
  static const double radiusCorner = 24;
  /// Le rayon plein.
  static const double radiusFull = 9999;
  /// Le fond « Blanc » d’une publication, choisi par son auteur.
  static const Color postWhite = Color(0xFFFFFFFF);
  /// Le fond « Rouge » d’une publication, choisi par son auteur.
  static const Color postRed = Color(0xFFE30613);
  /// Le fond « Noir » d’une publication, choisi par son auteur.
  static const Color postBlack = Color(0xFF242424);
  /// Le fond « Vert » d’une publication, choisi par son auteur.
  static const Color postGreen = Color(0xFF2A9D8F);
  /// Le fond « Violet » d’une publication, choisi par son auteur.
  static const Color postPurple = Color(0xFF8338EC);
  /// Le fond « Jaune » d’une publication, choisi par son auteur.
  static const Color postYellow = Color(0xFFE9C46A);
  /// Le fond « Bleu » d’une publication, choisi par son auteur.
  static const Color postBlue = Color(0xFF264653);
  /// Le lien « Appeler » d’un partenaire, icône et mot.
  static const Color partnerLinkCall = Color(0xFF15803D);
  /// Le lien « Écrire » d’un partenaire, icône et mot.
  static const Color partnerLinkEmail = Color(0xFF1D4ED8);
  /// Le lien « Itinéraire » d’un partenaire, icône et mot.
  static const Color partnerLinkDirections = Color(0xFFC2410C);
  /// Le lien Facebook d’un partenaire, logo et mot.
  static const Color partnerLinkFacebook = Color(0xFF0571EC);
  /// Le lien Instagram d’un partenaire, logo et mot.
  static const Color partnerLinkInstagram = Color(0xFFD73657);
  /// Le lien LinkedIn d’un partenaire, logo et mot.
  static const Color partnerLinkLinkedin = Color(0xFF0A66C2);
  /// Le lien YouTube d’un partenaire, logo et mot.
  static const Color partnerLinkYoutube = Color(0xFFEC0000);
  /// Le lien TikTok d’un partenaire, logo et mot.
  static const Color partnerLinkTiktok = Color(0xFF111111);
  /// Le lien X d’un partenaire, logo et mot.
  static const Color partnerLinkX = Color(0xFF111111);
  /// Un lien d’un partenaire que le Club nomme lui-même, icône et mot.
  static const Color partnerLinkOther = Color(0xFF7C3AED);
  /// L’ombre dure décalée de 2/3, sans flou (Signature 2).
  static const BoxShadow shadowHard = BoxShadow(color: Color(0xFFAEB8C3), offset: Offset(2, 3), blurRadius: 0, spreadRadius: 0);
  /// L’ombre dure sous le Bouton « Présent », d’un vert plus foncé que son aplat.
  static const BoxShadow shadowHardSuccess = BoxShadow(color: Color(0xFF083420), offset: Offset(2, 3), blurRadius: 0, spreadRadius: 0);
  /// Le relief doux, neutre et unique, à deux couches.
  static const List<BoxShadow> shadowSoft = [BoxShadow(color: Color(0x0D15191E), offset: Offset(0, 1), blurRadius: 2, spreadRadius: 0), BoxShadow(color: Color(0x1215191E), offset: Offset(0, 3), blurRadius: 10, spreadRadius: 0)];
  /// La largeur du trait oblique (Signature 4).
  static const double bandMarkerWidth = 5;
  /// La hauteur du trait oblique (Signature 4).
  static const double bandMarkerHeight = 16;
  /// L’inclinaison du trait oblique, en degrés (Signature 4).
  static const double bandMarkerSkew = -18;
  /// L’épaisseur de l’anneau de focus (ADR 0009).
  static const double focusWidth = 2;
  /// Le décalage de l’anneau de focus (ADR 0009).
  static const double focusOffset = 2;
  /// Une transition brève.
  static const Duration durationFast = Duration(milliseconds: 100);
  /// Une transition moyenne.
  static const Duration durationMedium = Duration(milliseconds: 180);
  /// Une transition longue.
  static const Duration durationSlow = Duration(milliseconds: 280);
  /// La courbe d’une entrée.
  static const Cubic easingEnter = Cubic(0.2, 0, 0, 1);
  /// La courbe d’une sortie.
  static const Cubic easingExit = Cubic(0.4, 0, 1, 1);
}

/// Les rôles de marque de l'identité Webisport. Un Club emploie son Thème résolu, jamais ceux-ci.
abstract final class WsWebisportTheme {
  /// Le chrome : la couleur la plus foncée du Thème, en aplat exact (Signature 3).
  static const Color chrome = Color(0xFF004AAD);
  /// L’encre posée sur le chrome, calculée par la règle de dérivation.
  static const Color onChrome = Color(0xFFFFFFFF);
  /// L’accent : l’autre couleur du Thème, en aplat exact, rare.
  static const Color accent = Color(0xFFDA1212);
  /// L’encre posée sur l’accent, calculée par la règle de dérivation.
  static const Color onAccent = Color(0xFFFFFFFF);
  /// Le texte coloré, dérivé du chrome et assombri jusqu’à l’AA (ADR 0004, 0005).
  static const Color coloredText = Color(0xFF004AAD);
  /// La Teinte du Thème : la couleur du Club, en version pâle (ADR 0015).
  static const Color themeTint = Color(0xFFE1E7FF);
  /// La Teinte du Thème appuyée.
  static const Color themeTintStrong = Color(0xFFCAD7FC);
  /// Le trait oblique, sur fond clair : l’accent, ou le chrome s’il est quasi blanc.
  static const Color themeMark = Color(0xFFDA1212);
  /// La 2ᵉ série d’un graphique ; la 1ʳᵉ est le chrome.
  static const Color themeSeries2 = Color(0xFF5988EE);
  /// La 3ᵉ série d’un graphique, hors courbe : elle ne tient pas 3:1 sur une Carte.
  static const Color themeSeries3 = Color(0xFFA8C0FF);
}
