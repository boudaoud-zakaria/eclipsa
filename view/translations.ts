// translations.ts
export const translations = {
  fr: {
    title: 'Eclipsa',
    subtitle: 'veuillez saisir toutes les données corrects pour votre suivi',
    consultMessage: 'Consultez votre sage femme',
    tensionArterielle: 'Tension artérielle',
    paSys: 'pa sys',
    paDia: 'pa dia',
    poids: 'Poids',
    poidsValue: 'Sa valeur',
    proteinurie: 'protéinurie',
    chooseOne: 'Choisissez-en un',
    symptoms: 'Symptômes',
    cephalees: 'céphalées 🤕',
    nausees: 'nausées / vomissements 🤢🤮',
    troubles: 'troubles visuelles 😵‍💫',
    brulures: 'brûlures épigastrique',
    mouvementsFoetaux: 'Mouvements fœtaux',
    save: 'Enregistrer',
    form: 'Formulaire',
    contactUrgence: "contact d'urgence",
    insertError: 'nous avons un problème lors de l\'insertion des données !',
    // Alert messages
    paSysLabel: 'pa dia',
    paDiaLabel: 'pa sys',
    poidsLabel: 'Poids',
    proteinurieLabel: 'protéinurie',
    symptomsLabel: 'Symptômes',
    mouvementsFoetauxLabel: 'Mouvements fœtaux'
  },
  ar: {
    title: 'إكليبسا',
    subtitle: 'يرجى إدخال جميع البيانات الصحيحة لمتابعتك',
    consultMessage: 'استشيري قابلتك',
    tensionArterielle: 'ضغط الدم',
    paSys: 'الانقباضي',
    paDia: 'الانبساطي',
    poids: 'الوزن',
    poidsValue: 'قيمته',
    proteinurie: 'البروتين في البول',
    chooseOne: 'اختاري واحداً',
    symptoms: 'الأعراض',
    cephalees: 'صداع 🤕',
    nausees: 'غثيان / قيء 🤢🤮',
    troubles: 'اضطرابات بصرية 😵‍💫',
    brulures: 'حرقة المعدة',
    mouvementsFoetaux: 'حركات الجنين',
    save: 'حفظ',
    form: 'النموذج',
    contactUrgence: 'اتصال طارئ',
    insertError: 'لدينا مشكلة في إدخال البيانات!',
    // Alert messages
    paSysLabel: 'الانبساطي',
    paDiaLabel: 'الانقباضي',
    poidsLabel: 'الوزن',
    proteinurieLabel: 'البروتين في البول',
    symptomsLabel: 'الأعراض',
    mouvementsFoetauxLabel: 'حركات الجنين'
  }
} as const;

export type Language = keyof typeof translations;