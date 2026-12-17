import { describe, expect, it } from "vitest";
import { findAnswer, getEntry, normalize, resolveLang } from "./engine";
import { DEFAULT_SUGGESTION_IDS, ENTRY_BY_ID, KNOWLEDGE_BASE } from "./knowledge";

const idFor = (question: string, lang: "fr" | "en" = "fr") => findAnswer(question, lang).entry?.id ?? null;

describe("normalize", () => {
  it("lowercases, strips accents and punctuation", () => {
    expect(normalize("  Quel est le TAUX d'intérêt ?! ")).toBe("quel est le taux d interet");
  });
});

describe("resolveLang", () => {
  it("defaults to French and recognises English variants", () => {
    expect(resolveLang(undefined)).toBe("fr");
    expect(resolveLang("fr-FR")).toBe("fr");
    expect(resolveLang("en")).toBe("en");
    expect(resolveLang("en-US")).toBe("en");
  });
});

describe("knowledge base integrity", () => {
  it("has unique ids and valid related references", () => {
    expect(ENTRY_BY_ID.size).toBe(KNOWLEDGE_BASE.length);
    for (const entry of KNOWLEDGE_BASE) {
      for (const related of entry.related ?? []) {
        expect(ENTRY_BY_ID.has(related), `${entry.id} -> ${related}`).toBe(true);
      }
    }
    for (const id of DEFAULT_SUGGESTION_IDS) expect(ENTRY_BY_ID.has(id)).toBe(true);
  });

  it("provides French and English content for every entry", () => {
    for (const entry of KNOWLEDGE_BASE) {
      for (const lang of ["fr", "en"] as const) {
        expect(entry.answer[lang].length, `${entry.id} ${lang} answer`).toBeGreaterThan(20);
        expect(entry.label[lang].length, `${entry.id} ${lang} label`).toBeGreaterThan(0);
        expect(entry.keywords[lang].length, `${entry.id} ${lang} keywords`).toBeGreaterThan(0);
      }
    }
  });
});

describe("findAnswer (français)", () => {
  it.each([
    ["Bonjour", "greeting"],
    ["merci beaucoup", "thanks"],
    ["Quel est le taux d'intérêt ?", "credit_rates"],
    ["taux crédit", "credit_rates"],
    ["Quelles sont les conditions pour avoir un crédit ?", "credit_eligibility"],
    ["quels documents pour un dossier de crédit", "credit_documents"],
    ["combien de temps pour rembourser", "credit_duration"],
    ["Quelle durée maximale pour un prêt logement ?", "credit_duration"],
    ["quelles garanties sont acceptées", "credit_guarantees"],
    ["je veux une caution hypothecaire", "credit_guarantees"],
    ["pénalité de retard", "credit_penalty"],
    ["que se passe-t-il si je suis en retard de paiement", "credit_penalty"],
    ["rééchelonner mon prêt", "credit_rescheduling"],
    ["l'assurance couvre le décès ?", "credit_insurance"],
    ["je veux un découvert", "credit_overdraft"],
    ["financer un marché public", "credit_contracts"],
    ["combien d'épargne faut-il", "credit_savings"],
    ["frais de dossier", "credit_fees"],
    ["qui approuve les crédits ?", "credit_approval_levels"],
    ["comment obtenir un crédit", "credit_process"],
    ["déblocage des fonds", "credit_disbursement"],
    ["remboursement anticipé", "credit_repayment"],
    ["comment faire un virement", "virement_ordre"],
    ["mon virement est refusé", "virement_refus"],
    ["virement compte à compte gratuit", "virement_sur_place"],
    ["virement vers une autre agence", "virement_deplace"],
    ["j'attends un virement reçu", "virement_recu"],
    ["salaire des fonctionnaires", "virement_salaire"],
    ["je veux encaisser un chèque", "cheque_encaissement"],
    ["ma CNI est périmée", "cheque_encaissement"],
    ["je veux déposer une plainte", "complaints"],
    ["je veux parler à un conseiller", "human_contact"],
  ])("%s → %s", (question, expected) => {
    expect(idFor(question)).toBe(expected);
  });

  it("tolerates plurals and small typos", () => {
    expect(idFor("les virements")).toBe("virement_overview");
    expect(idFor("pénalitees de retard")).toBe("credit_penalty");
    expect(idFor("garantis")).toBe("credit_guarantees");
  });

  it("falls back with default suggestions when nothing matches", () => {
    const result = findAnswer("zzzz qwerty", "fr");
    expect(result.entry).toBeNull();
    expect(result.suggestions.map((entry) => entry.id)).toEqual([...DEFAULT_SUGGESTION_IDS]);
  });

  it("returns no entry for empty input", () => {
    expect(findAnswer("   ", "fr").entry).toBeNull();
  });

  it("returns related suggestions for a matched entry", () => {
    const result = findAnswer("taux d'intérêt", "fr");
    expect(result.suggestions.length).toBeGreaterThan(0);
    expect(result.suggestions.length).toBeLessThanOrEqual(4);
  });
});

describe("findAnswer (English)", () => {
  it.each([
    ["hello", "greeting"],
    ["what is the interest rate", "credit_rates"],
    ["what are the requirements to get a loan", "credit_eligibility"],
    ["which documents do I need for the application file", "credit_documents"],
    ["late payment penalty", "credit_penalty"],
    ["how do I cash a cheque", "cheque_encaissement"],
    ["why was my transfer refused", "virement_refus"],
    ["incoming transfer not credited", "virement_recu"],
    ["loan insurance death", "credit_insurance"],
    ["I want to complain", "complaints"],
  ])("%s → %s", (question, expected) => {
    expect(idFor(question, "en")).toBe(expected);
  });
});

describe("getEntry", () => {
  it("looks up entries by id", () => {
    expect(getEntry("credit_rates")?.id).toBe("credit_rates");
    expect(getEntry("nope")).toBeNull();
  });
});
