import axios from "axios";
import { useState } from "react";
import Header from "./component/header";
import SliderCard from "./component/sliderCard";
import PptxGenJS from "pptxgenjs";
import jsPDF from "jspdf";
import { RiAiGenerate2 } from "react-icons/ri";
import { VscOpenPreview } from "react-icons/vsc";
import { FaDownload } from "react-icons/fa";
import LoadingScreen from "./component/LoadingScreen";


function App() {
  const [quastine, setQuastine] = useState("");
  const [answer, setAnswer] = useState([]);
  const [slide,setSlide] = useState([]);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [renderedImages, setRenderedImages] = useState([]);
  const [progress, setProgress] = useState({ stage: "", current: 0, total: 0 });
  const [downloadType, setDownloadType] = useState("pptx");
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);


  async function generateAnswer() {
    setAnswer([]);
    setIsLoading(true);
    try {
      const response = await axios({
        url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.REACT_APP_API_KEY}`,
        method: "post",
        data: {
          contents: [
            {
              parts: [
                {
                  text: `Generate a PowerPoint slide outline for the topic "${quastine}". Create 4 to 6 slides in total. Each slide should include a topic name and a 2-line descriptive outline that clearly explains what content the slide will cover.
Include the following structure:
The first slide should be a Welcome screen.
The second slide should be an Agenda screen.
The final slide should be a Thank You screen.
Return the response only in JSON format, following this schema:
[
 {
 "slideNo": "",
 "slidePoint": "",
 "outline": ""
 }
]
`,
                },
              ],
            },
          ],
        },
      });
      let raw = response.data.candidates[0].content.parts[0].text.trim();
      raw = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(raw);
      setAnswer(parsed);
    } catch (error) {
      console.error("Error generating outline:", error);
      alert("❌ Failed to generate outline. Try again.");
    } finally {
      setIsLoading(false);
    }
  }

const DESIGN_STYLE =
  "🧠 Build a creative pastel-style presentation with soft tones, rounded shapes, and hand-drawn illustrations. Ideal for design portfolios or fun workshops.";
const COLORS_CODE={"primary": "#F6D6FF",
      "secondary": "#A0E7E5",
      "accent": "#B4F8C8",
      "background": "#FFFFFF",
      "gradient": "linear-gradient(135deg, #F6D6FF, #A0E7E5, #B4F8C8)"};

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));


async function generatePPTSlide(){
  setSlide([]);
  setRenderedImages([]);
  setIsGenerating(true);
  setProgress({ stage: "Generating Slides", current: 0, total: answer.length });
  for (let x = 0; x < answer.length; x++) {
    try {
      const response = await axios({
        url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.REACT_APP_API_KEY}`,
        method: "post",
        data: {
          contents: [
            {
              parts: [
                {
                  text: `Generate HTML (TailwindCSS + Flowbite UI + Lucide Icons) 
code for a 16:9 ppt slider in Modern Dark style.
${DESIGN_STYLE}. No responsive design; use a fixed 16:9 layout for slides.
Use Flowbite component structure. Use different layouts depending on content and style.
Use TailwindCSS colors like primary, accent, gradients, background, etc., and include colors from ${COLORS_CODE}.
MetaData for Slider: ${answer[x].outline}

- Ensure images are optimized to fit within their container div and do not overflow.
- Use proper width/height constraints on images so they scale down if needed to remain inside the slide.
- Maintain 16:9 aspect ratio for all slides and all media.
- Use CSS classes like 'object-cover' or 'object-contain' for images to prevent stretching or overflow.
- Use grid or flex layouts to properly divide the slide so elements do not overlap.

Generate Image if needed using:
'https://ik.imagekit.io/ikmedia/ik-genimg-prompt-{imagePrompt}/{altImageName}.jpg'
Replace {imagePrompt} with relevant image prompt and altImageName with a random image name.  

<!-- Slide Content Wrapper (Fixed 16:9 Aspect Ratio) -->
<div class="w-[800px] h-[500px] relative overflow-hidden">
  <!-- Slide content here -->
</div>
Also do not add any overlay : Avoid this :
    <div class="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-20"></div>


Just provide body content for 1 slider. Make sure all content, including images, stays within the main slide div and preserves the 16:9 ratio.
 i want only HTML body code without "\\n" except that i don't want any thing like "How to use it:","Key improvements and explanations:" est. i don't want.`,
                },
              ],
            },
          ],
        },
      });
      let rawText =
        response?.data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
      rawText = rawText
        .replace(/```html|```/g, "")
        .replace(/\\n/g, "")
        .trim();
      setSlide((prev) => [...prev, rawText]);
      setProgress((p) => ({ ...p, current: x + 1 }));
      await sleep(400);
    } catch (err) {
      console.error("Error generating slide", x, err?.response ?? err);
      setSlide((prev) => [
        ...prev,
        `<div style="display:flex;justify-content:center;align-items:center;width:100%;height:100%;background:#eee;font-size:24px;">Slide ${
          x + 1
        } generation failed</div>`,
      ]);
    }
  }
      setProgress({ stage: "Rendering Slides", current: 0, total: answer.length });
      setIsGenerating(false);

  }

  const handleSlideRendered = (index, dataUrl) => {
    setRenderedImages((prev) => {
      const updated = [...prev];
      updated[index] = dataUrl;
      return updated;
    });
    setProgress((p) => ({ ...p, current: index + 1 }));
  };


const exportSlides = async () => {
  if (!renderedImages.length) {
    alert("Slides are still rendering. Please wait a few seconds.");
    return;
  }

  setDownloadLoading(true);

  if (downloadType === "pptx") {
    const pptx = new PptxGenJS();
    renderedImages.forEach((img) => {
      if (!img) return;
      const slide = pptx.addSlide();
      slide.addImage({ data: img, x: 0, y: 0, w: 10, h: 5.625 });
    });
    await pptx.writeFile({ fileName: "AI_Presentation.pptx" });
  } else {
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "in",
      format: [10, 5.625],
    });
    renderedImages.forEach((img, i) => {
      if (i > 0) pdf.addPage();
      pdf.addImage(img, "PNG", 0, 0, 10, 5.625);
    });
    pdf.save("AI_Presentation.pdf");
  }

  setDownloadLoading(false);
  console.log("✅ PPT generated successfully!");
};

  return (
    <div className="bg-gray-200 max-h-screen overflow-y-auto">
      <Header />
      <div className=" min-h-screen flex flex-col justify-center items-center py-20">
        <div className="flex text-6xl font-bold">
          Smart AI Presentation Agent
        </div>
        <div className="text-blue-400 text-4xl font-mono">
          create your own slides in seconds.
        </div>
        <div>
          <textarea
            className="scrollbar-hide text-xl border border-none outline-none focus:outline-none focus:ring-0
             shadow-lg resize-none h-36  w-[900px] m-4 p-3 rounded-3xl"
            value={quastine}
            onChange={(e) => setQuastine(e.target.value)}
            placeholder="Describe What you want for your slides."
          ></textarea>
        </div>
        <div className="flex w-[900px] justify-end pr-5">
          <button
            className=" bg-white rounded-lg h-14 text-lg gap-2 font-bold w-36 flex justify-center items-center border border-slate-400 hover:text-slate-500"
            onClick={generateAnswer}
          >
            Generate <RiAiGenerate2 className=" h-10 w-10" />
          </button>
        </div>
        {isLoading && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col justify-center items-center space-y-4 animate-pulse">
              <div className="w-20 h-20 border-8 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
              <div className="text-2xl font-bold text-gray-700">
                Generating, please wait...
              </div>
            </div>
          </div>
        )}
        <div className="bg-gray-200 w-full m-5 rounded p-2 flex justify-center items-center">
          <div>
            {answer.map((val, ind) => (
              <div
                key={ind}
                className="bg-white m-4 flex flex-row justify-start item-top gap-2 w-[900px] rounded-2xl border border-black max-h-40 p-6"
              >
                <div className="bg-slate-400 text-2xl font-bold h-10 w-10 rounded-xl flex justify-center items-center">
                  {val.slideNo}
                </div>
                <div className="w-[900px]">
                  <div className="text-2xl font-bold">{val.slidePoint}</div>
                  <div className=" text-xl">{val.outline}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {answer.length > 0 && (
          <button
            onClick={generatePPTSlide}
            className=" bg-blue-500 rounded-lg h-16 text-xl gap-1 font-bold w-64 p-2 flex justify-center items-center border border-slate-400 hover:text-slate-700 active:bg-red-500"
          >
            Preview Your Presentation <VscOpenPreview className=" h-10 w-10" />
          </button>
        )}
      </div>
      {isGenerating && <LoadingScreen />}
      {progress.stage && (
        <div className="mb-4 text-center">
          <div className="text-lg font-semibold ">{progress.stage}</div>
          <div className="flex justify-center">
            <div className="w-64 bg-gray-300 rounded-full h-3 mt-2 relative">
              <div
                className="bg-green-500 h-3 rounded-full"
                style={{
                  width: `${(progress.current / progress.total) * 100}%`,
                }}
              ></div>
            </div>
          </div>
          <div className="text-sm mt-1">
            {progress.current}/{progress.total}
          </div>
        </div>
      )}
      <div>
        {slide.map((val, ind) => {
          return (
            <div key={ind}>
              <SliderCard
                code={val}
                index={ind}
                color={COLORS_CODE}
                onRendered={handleSlideRendered}
              />
            </div>
          );
        })}
      </div>
      {slide.length > 0 && (
        <div className="flex items-center justify-center gap-3 mt-6 mb-3">
          <select
            value={downloadType}
            onChange={(e) => setDownloadType(e.target.value)}
            className="border border-gray-400 rounded-lg p-3 w-24"
          >
            <option className=" bg-orange-700" value="pptx">
              PPTX
            </option>
            <option className=" bg-red-500" value="pdf">
              PDF
            </option>
          </select>

          <button
            onClick={exportSlides}
            className="bg-green-600 text-white px-6 py-3 rounded-lg h-14 w-52 flex justify-center items-center gap-2 text-lg font-bold"
          >
            {downloadLoading
              ? `Exporting ${downloadType.toUpperCase()}...`
              : `Download ${downloadType.toUpperCase()}`}
            <FaDownload className=" h-8 w-8" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
