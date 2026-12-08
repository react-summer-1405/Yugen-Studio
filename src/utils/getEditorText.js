import edjsParser from "editorjs-parser";
import { convert } from "html-to-text";
import { parseEditorData } from "./parseEditorData";

const parser = new edjsParser();

export const getEditorText = (data) =>
  convert(parser.parse(parseEditorData(data)), {
    wordwrap: false,
  }).trim();
