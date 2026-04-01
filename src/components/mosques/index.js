export {
  MasjidNabawiComplete,
  MasjidNabawiSilhouette,
  MasjidNabawiDropZones,
  MasjidNabawiDropZones as MasjidNabawiPieceDropZones,
  MasjidNabawiPieces,
  MasjidNabawiDistractors,
} from './MasjidNabawiSVG';

export { MasjidNabawiInlineSVG } from './MasjidNabawiInlineSVG';

export { MasjidNabawiSilhouette as MasjidNabawiGreySilhouette } from './MasjidNabawiSilhouetteSVG';

// New piece-based exports
export {
  PIECE_DATA,
  DROP_ZONES,
  DISTRACTOR_DATA,
  BOARD_DIMENSIONS,
  MasjidNabawiPieceDropZones as NewMasjidNabawiDropZones,
  MasjidNabawiDistractors as NewMasjidNabawiDistractors,
  PuzzlePiece,
  DistractorPiece,
  DropZone,
  MasjidNabawiBoard,
  EducationalMessage,
  getPieceById,
  getPieceByName,
  getDistractorById,
  getDropZoneForPiece,
  isDistractor,
  getRandomDistractors,
  checkPlacement,
} from './MasjidNabawiPieces';
