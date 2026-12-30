"use client";

type SaveContactButtonProps = {
  className?: string;
  label?: string;
};

const VCARD_CONTENT = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Naidu;Murali N;;;",
  "FN:Murali N Naidu",
  "TITLE:Founder & CEO",
  "ORG:PANDAeCe Pvt Ltd",
  "TEL;TYPE=CELL:+918217794751",
  "EMAIL;TYPE=WORK:[email]",
  "URL:https://[yourdomain]",
  "URL;TYPE=LinkedIn:https://www.linkedin.com/in/muralinnaidu/",
  "NOTE:Performance Marketer | Growth & Startup Consultant",
  "END:VCARD",
].join("\r\n");

export default function SaveContactButton({
  className = "text-link",
  label = "⤓ Save My Contact",
}: SaveContactButtonProps) {
  function handleDownload() {
    const blob = new Blob([VCARD_CONTENT], {
      type: "text/vcard;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Murali-N-Naidu-PANDAeCe.vcf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      className={className}
      data-cta="save-contact"
      style={{ background: "transparent", border: 0, cursor: "pointer", padding: 0 }}
    >
      {label}
    </button>
  );
}

