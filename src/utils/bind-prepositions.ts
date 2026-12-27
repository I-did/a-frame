const preposition = /(?<![\p{L}\p{N}_-])(без|безо|в|и|во|для|до|за|из|из-за|из-под|изо|к|ко|между|на|над|надо|о|об|обо|от|ото|перед|передо|по|под|подо|при|про|с|со|у|через)[ \t]+(?=\S)/giu;

export function bindPrepositions(text: string) {
  return text.replace(preposition, '$1 ');
}
