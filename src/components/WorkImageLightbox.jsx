// src/components/WorkImageLightbox.jsx
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import styles from "./WorkImageLightbox.module.css";

export default function WorkImageLightbox({ src, alt }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false); // ズーム状態を管理

  useEffect(() => {
    setMounted(true);
  }, []);

  // モーダルが閉じたらズーム状態もリセット
  useEffect(() => {
    if (!open) {
      setIsZoomed(false);
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(true)}
        aria-label={`${alt}を拡大表示`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 800px) 100vw, 420px"
          className={styles.image}
        />
        <span className={styles.zoomHint}>
          <ZoomIn size={16} strokeWidth={2} />
          クリックで拡大
        </span>
      </button>

      {open &&
        mounted &&
        createPortal(
          <div
            className={styles.overlay}
            role="dialog"
            aria-modal="true"
            aria-label={`${alt}の拡大表示`}
            onClick={() => setOpen(false)}
          >
            {/* 閉じるボタン */}
            <button
              type="button"
              className={styles.closeButton}
              onClick={() => setOpen(false)}
              aria-label="拡大表示を閉じる"
            >
              <X size={24} strokeWidth={2} />
            </button>

            {/* 画像ラッパー：クリックでズームの切替 */}
            <div
              className={styles.overlayImageWrapper}
              onClick={(event) => {
                event.stopPropagation(); // 背景の閉じるイベントを防止
                setIsZoomed((prev) => !prev);
              }}
              style={{
                cursor: isZoomed ? "zoom-out" : "zoom-in",
                overflow: isZoomed ? "auto" : "hidden", // 拡大時にスクロール可能にする
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  transform: isZoomed ? "scale(1.8)" : "scale(1)", // 1.8倍に拡大
                  transition: "transform 0.25s ease",
                  transformOrigin: "center center",
                }}
              >
                <Image src={src} alt={alt} fill sizes="90vw" className={styles.overlayImage} />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}