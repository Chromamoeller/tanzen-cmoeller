export const CONTACT_EMAIL = "tanzen.cmoeller@gmx.de";

export const PHONES = [
  { label: "0151 40144251", href: "tel:+4915140144251" },
  { label: "0177 8903997", href: "tel:+491778903997" },
];

export const ADDRESS = "Eichenstraße 11, 82061 Neuried";

export const SOCIALS = {
  facebook: "https://www.facebook.com/profile.php?id=100089205738881",
  instagram: "https://instagram.com/tanzen.cmoeller?igshid=YmMyMTA2M2Y=",
};

export function mailto(subject: string, bodyLines: string[] = []) {
  const body = bodyLines.join("\r\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

export function registrationMail(courseLabel: string, couple = true) {
  return mailto(`Anmeldung: ${courseLabel}`, [
    "Hallo,",
    "",
    `ich melde mich für folgenden Kurs an: ${courseLabel}`,
    "",
    "Vor- und Nachname: ",
    ...(couple ? ["Name des Tanzpartners / der Tanzpartnerin: "] : []),
    "Telefonnummer für Rückfragen: ",
    "Vorkenntnisse (optional): ",
    "",
  ]);
}

export const privateLessonMail = mailto("Anfrage Privatstunde", [
  "Hallo,",
  "",
  "ich interessiere mich für eine Privatstunde.",
  "",
  "Vor- und Nachname: ",
  "Telefonnummer für Rückfragen: ",
  "Wunschtanz / Anlass (optional): ",
  "",
]);
