import {
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import toast from "react-hot-toast";

export default function ContactInfoCard({
  icon: Icon,
  title,
  value,
  href,
  external = false,
  copyable = false,
}) {
  const [copied, setCopied] =
    useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        value
      );

      setCopied(true);

      toast.success("Copied to clipboard");

      clearTimeout(timerRef.current);

      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      toast.error(
        "Unable to copy. Please copy manually."
      );
    }
  };

  return (
    <article className="contact-info-card">

      <div className="contact-info-icon">

        <Icon
          size={24}
          strokeWidth={1.6}
        />

      </div>

      <div className="contact-info-content">

        <h3>{title}</h3>

        {href ? (
          <a
            href={href}
            target={
              external ? "_blank" : undefined
            }
            rel={
              external
                ? "noopener noreferrer"
                : undefined
            }
          >
            {value}
          </a>
        ) : (
          <p>{value}</p>
        )}

      </div>

      {copyable ? (
        <button
          type="button"
          onClick={handleCopy}
          className="contact-copy-button"
          aria-label={`Copy ${title}`}
          title={`Copy ${title}`}
        >

          {copied ? (
            <Check size={17} />
          ) : (
            <Copy size={17} />
          )}

        </button>
      ) : external && href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-copy-button"
          aria-label={`Open ${title}`}
        >

          <ArrowUpRight size={18} />

        </a>
      ) : null}

    </article>
  );
}
