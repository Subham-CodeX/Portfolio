import { Download } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import { resumeInfo } from "../../data/resume";

export default function ResumeHeader() {
  return (
    <header className="resume-header">

      <div className="min-w-0">

        <SectionTitle
          eyebrow="My Professional Journey"
          title={resumeInfo.title}
          subtitle={resumeInfo.subtitle}
        />

      </div>

      {resumeInfo.pdfAvailable ? (
        <a
          href={resumeInfo.pdfUrl}
          download="Subham-Resume.pdf"
          className="resume-download-button"
        >
          <Download size={18} />

          Download PDF
        </a>
      ) : (
        <button
          type="button"
          disabled
          className="resume-download-button"
          title="Resume PDF has not been uploaded yet"
        >
          <Download size={18} />

          Download PDF
        </button>
      )}

    </header>
  );
}
