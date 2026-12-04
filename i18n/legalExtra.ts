type Sec = { heading: string; body: string };

// თარგმანები ემთხვევა legalDictionary.ts-ის სექციებს იმავე რიგით
export const legalExtra: Record<string, Record<string, Sec[]>> = {
  de: {
    shipping: [
      {
        heading: "Bearbeitungszeit",
        body: "Bestellungen werden innerhalb von 1–3 Werktagen nach Zahlungsbestätigung bearbeitet.",
      },
      {
        heading: "Lieferzeit",
        body: "Die Produkte werden aus Partnerlagern (CJ Dropshipping) versendet. Die Lieferung dauert in der Regel 8 bis 50 Tage, je nach Produkt, Lager und Zielland. Es handelt sich um Schätzungen, nicht um garantierte Liefertermine.",
      },
      {
        heading: "Sendungsverfolgung",
        body: "Sobald Tracking-Informationen für Ihr Paket verfügbar sind, senden wir sie Ihnen per E-Mail.",
      },
      {
        heading: "Verspätete oder verlorene Pakete",
        body: "Wenn Ihr Paket sehr verspätet ist oder verloren scheint, schreiben Sie uns mit Ihrer Bestellnummer an {email}. Wir veranlassen eine erneute Lieferung oder eine Erstattung.",
      },
      {
        heading: "Lieferadresse",
        body: "Bitte prüfen Sie Ihre Adresse vor der Bestellung sorgfältig. Falls Sie einen Fehler bemerken, kontaktieren Sie uns so schnell wie möglich unter {email}.",
      },
    ],
    returns: [
      {
        heading: "14 Tage Rückgabe",
        body: "Sie können innerhalb von 14 Tagen nach Erhalt Ihrer Bestellung eine Rückgabe beantragen, wenn der Artikel unbenutzt und in der Originalverpackung ist.",
      },
      {
        heading: "So geht die Rückgabe",
        body: "Schreiben Sie uns an {email} mit Ihrer Bestellnummer und dem Grund der Rückgabe. Wir antworten mit den Rückgabeanweisungen. Bitte senden Sie nichts zurück, bevor Sie von uns gehört haben.",
      },
      {
        heading: "Rücksendekosten",
        body: "Sofern der Artikel nicht defekt, beschädigt oder falsch geliefert wurde, trägt der Kunde die Kosten der Rücksendung.",
      },
      {
        heading: "Defekte, beschädigte oder falsche Artikel",
        body: "Wenn Ihr Artikel defekt, beschädigt oder anders als bestellt ankommt, kontaktieren Sie uns innerhalb von 14 Tagen nach Erhalt und fügen Sie Fotos bei. Wir senden Ihnen Ersatz oder erstatten den Betrag.",
      },
      {
        heading: "Erstattungen",
        body: "Nachdem wir den zurückgesendeten Artikel erhalten und geprüft haben, erfolgt die Erstattung innerhalb von 14 Tagen auf die ursprüngliche Zahlungsmethode.",
      },
    ],
    privacy: [
      {
        heading: "Wer wir sind",
        body: "Nyxavor Store ist ein Online-Shop. Bei Fragen zu Ihren personenbezogenen Daten erreichen Sie uns unter {email}.",
      },
      {
        heading: "Welche Daten wir erheben",
        body: "Wenn Sie ein Konto erstellen oder eine Bestellung aufgeben, erheben wir Ihren Namen, Ihre E-Mail-Adresse, Telefonnummer, Lieferadresse, den Inhalt Ihrer Bestellung, Ihre Anmerkungen sowie Ihre Sprach- und Währungswahl.",
      },
      {
        heading: "Wofür wir sie verwenden",
        body: "Wir verwenden Ihre Daten, um Ihre Bestellung zu bearbeiten und zu liefern, Sie dazu zu kontaktieren, Ihre Fragen zu beantworten und gesetzliche sowie buchhalterische Pflichten zu erfüllen.",
      },
      {
        heading: "Wer Ihre Daten erhält",
        body: "Wir geben Daten nur an Dienste weiter, die für den Betrieb des Shops nötig sind: Supabase (Datenbank und Konten), Vercel (Hosting und Statistik), Resend (Bestell-E-Mails), Crisp (Kundenchat), unseren Zahlungsdienstleister, sobald Online-Zahlungen aktiviert sind, sowie CJ Dropshipping und Transportunternehmen, die Ihren Namen, Ihre Adresse und Telefonnummer für die Zustellung benötigen. Wir verkaufen Ihre Daten nicht.",
      },
      {
        heading: "Übermittlung in Drittländer",
        body: "Einige dieser Dienste und Lager befinden sich außerhalb Ihres Landes, auch außerhalb der Europäischen Union. Ihre Daten können dort verarbeitet werden.",
      },
      {
        heading: "Zahlungen",
        body: "Sobald Online-Zahlungen aktiviert sind, werden Kartendaten vom Zahlungsdienstleister verarbeitet. Wir speichern Ihre Kartennummer nicht.",
      },
      {
        heading: "Cookies und lokaler Speicher",
        body: "Wir speichern Warenkorb, Sprache, Währung und Design in Ihrem Browser. Das Crisp-Chat-Widget kann eigene Cookies setzen. Vercel Analytics misst Seitenaufrufe. Chat und Statistik werden nur geladen, wenn Sie im Cookie-Banner zustimmen.",
      },
      {
        heading: "Speicherdauer",
        body: "Bestelldaten speichern wir, solange sie zur Erfüllung der Bestellung und für gesetzliche und buchhalterische Pflichten nötig sind. Kontodaten bleiben gespeichert, bis Sie deren Löschung verlangen.",
      },
      {
        heading: "Ihre Rechte",
        body: "Sie können Auskunft, Berichtigung, Löschung, Einschränkung oder Übertragung Ihrer personenbezogenen Daten verlangen und der Verarbeitung widersprechen. Schreiben Sie an {email}. Außerdem haben Sie das Recht, sich bei Ihrer zuständigen Datenschutzbehörde zu beschweren.",
      },
    ],
    terms: [
      {
        heading: "Demo-Modus",
        body: "Solange der Shop als Demonstration gekennzeichnet ist, dienen die Produkte nur zum Testen, Bestellungen werden nicht ausgeführt und es werden keine echten Zahlungen akzeptiert. Bitte geben Sie keine echten Zahlungsdaten ein.",
      },
      {
        heading: "Bestellungen",
        body: "Die Bestellung ist ein Angebot zum Kauf. Der Vertrag kommt zustande, wenn wir die Bestellung per E-Mail bestätigen. Wir können eine Bestellung mit voller Erstattung stornieren, wenn ein Artikel nicht verfügbar ist oder ein Preis irrtümlich angezeigt wurde.",
      },
      {
        heading: "Preise",
        body: "Die Preise werden in US-Dollar festgelegt. Andere Währungen werden zur Orientierung als ungefähre Umrechnung angezeigt.",
      },
      {
        heading: "Lieferung und Rückgabe",
        body: "Lieferzeiten und Rückgabebedingungen sind in unseren Versandinformationen und im Rückgaberecht beschrieben, die Bestandteil dieser Bedingungen sind.",
      },
      {
        heading: "Produktinformationen",
        body: "Wir bemühen uns um genaue Produktbeschreibungen. Farben und Details können leicht von den Fotos abweichen.",
      },
      {
        heading: "Haftung",
        body: "Diese Bedingungen schränken Ihre gesetzlichen Verbraucherrechte nicht ein. Darüber hinaus haften wir im gesetzlich zulässigen Rahmen nicht für indirekte Schäden.",
      },
      {
        heading: "Fragen",
        body: "Bei Fragen zu diesen Bedingungen schreiben Sie an {email}.",
      },
    ],
    contact: [
      {
        heading: "E-Mail",
        body: "Schreiben Sie uns an {email}. Wenn Ihre Frage eine Bestellung betrifft, geben Sie bitte die verwendete E-Mail-Adresse und die nach dem Checkout angezeigte Bestellnummer an.",
      },
      {
        heading: "Antwortzeit",
        body: "Wir bemühen uns, innerhalb von 2 Werktagen zu antworten.",
      },
      {
        heading: "Live-Chat",
        body: "Wenn verfügbar, können Sie auch das Chat-Widget am unteren Seitenrand nutzen.",
      },
    ],
  },
  fr: {
    shipping: [
      {
        heading: "Délai de traitement",
        body: "Les commandes sont traitées dans un délai de 1 à 3 jours ouvrables après confirmation du paiement.",
      },
      {
        heading: "Délai de livraison",
        body: "Les produits sont expédiés depuis des entrepôts partenaires (CJ Dropshipping). La livraison prend généralement de 8 à 50 jours selon le produit, l'entrepôt et le pays de destination. Il s'agit d'estimations, et non de dates de livraison garanties.",
      },
      {
        heading: "Suivi",
        body: "Dès que les informations de suivi de votre colis sont disponibles, nous vous les envoyons par e-mail.",
      },
      {
        heading: "Colis en retard ou perdu",
        body: "Si votre colis est très en retard ou semble perdu, écrivez-nous à {email} avec votre numéro de commande. Nous organiserons un nouvel envoi ou un remboursement.",
      },
      {
        heading: "Adresse de livraison",
        body: "Veuillez vérifier soigneusement votre adresse avant de commander. Si vous remarquez une erreur, contactez-nous dès que possible à {email}.",
      },
    ],
    returns: [
      {
        heading: "Retours sous 14 jours",
        body: "Vous pouvez demander un retour dans les 14 jours suivant la réception de votre commande si l'article est inutilisé et dans son emballage d'origine.",
      },
      {
        heading: "Comment retourner",
        body: "Écrivez-nous à {email} avec votre numéro de commande et le motif du retour. Nous vous répondrons avec les instructions de retour. Merci de ne rien renvoyer avant d'avoir de nos nouvelles.",
      },
      {
        heading: "Frais de retour",
        body: "Sauf si l'article est défectueux, endommagé ou non conforme à votre commande, les frais de retour sont à la charge du client.",
      },
      {
        heading: "Articles défectueux, endommagés ou erronés",
        body: "Si votre article arrive défectueux, endommagé ou différent de votre commande, contactez-nous dans les 14 jours suivant la réception et joignez des photos. Nous vous enverrons un remplacement ou vous rembourserons.",
      },
      {
        heading: "Remboursements",
        body: "Après réception et vérification de l'article retourné, le remboursement est effectué sur le moyen de paiement d'origine dans un délai de 14 jours.",
      },
    ],
    privacy: [
      {
        heading: "Qui sommes-nous",
        body: "Nyxavor Store est une boutique en ligne. Pour toute question sur vos données personnelles, écrivez-nous à {email}.",
      },
      {
        heading: "Données que nous collectons",
        body: "Lorsque vous créez un compte ou passez commande, nous collectons votre nom, votre adresse e-mail, votre numéro de téléphone, votre adresse de livraison, le contenu de votre commande, vos remarques éventuelles ainsi que votre choix de langue et de devise.",
      },
      {
        heading: "Pourquoi nous les utilisons",
        body: "Nous utilisons vos données pour traiter et livrer votre commande, vous contacter à ce sujet, répondre à vos questions et respecter nos obligations légales et comptables.",
      },
      {
        heading: "Qui reçoit vos données",
        body: "Nous ne partageons les données qu'avec les services nécessaires au fonctionnement de la boutique : Supabase (base de données et comptes), Vercel (hébergement et statistiques), Resend (e-mails de commande), Crisp (chat client), notre prestataire de paiement lorsque les paiements en ligne seront activés, ainsi que CJ Dropshipping et les transporteurs, qui ont besoin de votre nom, adresse et numéro de téléphone pour livrer votre colis. Nous ne vendons pas vos données.",
      },
      {
        heading: "Transferts internationaux",
        body: "Certains de ces services et entrepôts se trouvent hors de votre pays, y compris hors de l'Union européenne. Vos données peuvent y être traitées.",
      },
      {
        heading: "Paiements",
        body: "Lorsque les paiements en ligne seront activés, les données de carte seront traitées par le prestataire de paiement. Nous ne conservons pas votre numéro de carte.",
      },
      {
        heading: "Cookies et stockage local",
        body: "Nous enregistrons votre panier, votre langue, votre devise et votre thème dans votre navigateur. Le widget de chat Crisp peut déposer ses propres cookies. Vercel Analytics mesure les visites. Le chat et les statistiques ne sont chargés que si vous les acceptez dans la bannière de cookies.",
      },
      {
        heading: "Durée de conservation",
        body: "Nous conservons les données de commande aussi longtemps que nécessaire pour exécuter la commande et respecter les obligations légales et comptables. Les données du compte sont conservées jusqu'à ce que vous demandiez leur suppression.",
      },
      {
        heading: "Vos droits",
        body: "Vous pouvez demander l'accès, la rectification, l'effacement, la limitation ou la portabilité de vos données personnelles, et vous opposer à leur utilisation. Écrivez à {email}. Vous avez également le droit d'introduire une réclamation auprès de votre autorité de protection des données.",
      },
    ],
    terms: [
      {
        heading: "Mode démonstration",
        body: "Tant que la boutique est indiquée comme démonstration, les produits sont fournis à titre de test, les commandes ne sont pas exécutées et aucun paiement réel n'est accepté. Merci de ne pas saisir de véritables données de paiement.",
      },
      {
        heading: "Commandes",
        body: "Passer commande constitue une offre d'achat. Le contrat est conclu lorsque nous confirmons la commande par e-mail. Nous pouvons annuler une commande, avec remboursement intégral, si un article est indisponible ou si un prix a été affiché par erreur.",
      },
      {
        heading: "Prix",
        body: "Les prix sont fixés en dollars américains. Les autres devises sont affichées à titre indicatif, sous forme de conversions approximatives.",
      },
      {
        heading: "Livraison et retours",
        body: "Les délais de livraison et les conditions de retour sont décrits dans notre politique de livraison et notre politique de retours, qui font partie des présentes conditions.",
      },
      {
        heading: "Informations sur les produits",
        body: "Nous nous efforçons de décrire les produits avec exactitude. Les couleurs et les détails peuvent différer légèrement des photos.",
      },
      {
        heading: "Responsabilité",
        body: "Rien dans ces conditions ne limite vos droits légaux de consommateur. Pour le reste, nous ne sommes pas responsables des pertes indirectes dans la mesure permise par la loi.",
      },
      {
        heading: "Questions",
        body: "Pour toute question sur ces conditions, écrivez à {email}.",
      },
    ],
    contact: [
      {
        heading: "E-mail",
        body: "Écrivez-nous à {email}. Si votre question concerne une commande, indiquez l'adresse e-mail utilisée et le numéro de commande affiché après le paiement.",
      },
      {
        heading: "Délai de réponse",
        body: "Nous nous efforçons de répondre sous 2 jours ouvrables.",
      },
      {
        heading: "Chat en direct",
        body: "Lorsqu'il est disponible, vous pouvez aussi utiliser le widget de chat en bas de la page.",
      },
    ],
  },
};
