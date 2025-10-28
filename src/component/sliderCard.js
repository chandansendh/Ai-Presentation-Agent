import { useRef, useEffect, } from "react";
import * as htmlToImage from "html-to-image";

function SliderCard({ code, color, onRendered, index }) {
  const iframeRef = useRef(null);
  const renderedRef = useRef(false);

  const HTML_DEFAULT = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AI Presentation Preview</title>

  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: ${JSON.stringify(color || {})}
        }
      }
    }
  </script>
</head>
${code}
</html>
`;

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const doc = iframe.contentDocument;
    if (!doc) return;

    doc.open();
    doc.write(HTML_DEFAULT);
    doc.close();

    iframe.onload = async () => {
      if (renderedRef.current) return;
      renderedRef.current = true;

      try {
        const iframeDoc =
          iframe.contentDocument || iframe.contentWindow.document;
        const body = iframeDoc.body;
        const dataUrl = await htmlToImage.toPng(body);
        onRendered(index, dataUrl);
      } catch (err) {
        console.error("Error converting slide", err);
      }
    };
  }, [code]);

  return (
    <div className="flex flex-col items-center overflow-hidden scrollbar-hide">
      <iframe
        ref={iframeRef}
        title="PPT Slide Preview"
        className="w-[810px] h-[500px] border rounded-2xl shadow-lg pt-5 pl-1"
        sandbox="allow-scripts allow-same-origin allow-popups allow-modals"
      />
      <div className="text-xl font-bold text-blue-800 mt-2 font-mono pb-10">Slide {index + 1}</div>
    </div>
  );
}

export default SliderCard;
