import edjsParser from "editorjs-parser";
import { parseEditorData } from "@/utils/parseEditorData";

const parser = new edjsParser();

const EditorRenderer = ({ data }) => {
  const parsedData = parseEditorData(data);

  if (!parsedData.blocks.length) return null;

  const html = parser.parse(parsedData);

  return (
    <div
      className="
        text-(--text-primary) leading-8

        [&_h1]:text-3xl
        [&_h2]:text-2xl
        [&_h3]:text-xl
        [&_h4]:text-lg
        [&_h5]:text-base
        [&_h6]:text-sm

        [&_:is(h1,h2,h3,h4,h5,h6)]:font-bold
        [&_:is(h1,h2,h3,h4,h5,h6)]:mt-8
        [&_:is(h1,h2,h3,h4,h5,h6)]:mb-3

        [&_p]:my-4

        [&_a]:text-[#3772ff]
        [&_a]:underline

        [&_ul]:list-disc
        [&_ol]:list-decimal
        [&_ul]:my-4
        [&_ol]:my-4
        [&_li]:ms-6
        [&_li]:my-1

        [&>*:first-child]:mt-0
        [&>*:last-child]:mb-0
      "
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default EditorRenderer;
