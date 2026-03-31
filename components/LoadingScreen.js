"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function LoadingScreen({ onComplete }) {
  const canvasRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const MOBILE = W < 768;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !MOBILE,
      alpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x03111f, 1);

    const scene = new THREE.Scene();
    const clock = new THREE.Clock();
    scene.fog = new THREE.FogExp2(0x03111f, 0.022);

    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
    camera.position.set(0, 4, 10);
    camera.lookAt(0, 0, 0);

    // Lighting
    scene.add(new THREE.AmbientLight(0x112244, 0.9));
    const sunL = new THREE.DirectionalLight(0x1e6fd9, 1.2);
    sunL.position.set(6, 8, 4);
    scene.add(sunL);
    const tealL = new THREE.PointLight(0x00a8a8, 4, 16);
    tealL.position.set(-3, 2, 4);
    scene.add(tealL);
    const blueL = new THREE.PointLight(0x0a4f9a, 2.5, 14);
    blueL.position.set(4, -1, 3);
    scene.add(blueL);

    // Ocean
    const SEG = MOBILE ? 100 : 180;
    const SEGZ = MOBILE ? 70 : 120;
    const oGeo = new THREE.PlaneGeometry(28, 22, SEG, SEGZ);
    oGeo.rotateX(-Math.PI / 2);
    const oMat = new THREE.MeshPhongMaterial({
      color: 0x0a3a5c,
      emissive: 0x001a33,
      specular: 0x1e6fd9,
      shininess: 85,
      transparent: true,
      opacity: 0,
    });
    const ocean = new THREE.Mesh(oGeo, oMat);
    ocean.position.y = -0.6;
    scene.add(ocean);

    const posAttr = oGeo.attributes.position;
    const baseY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) baseY[i] = posAttr.getY(i);

    // Foam
    const FN = MOBILE ? 60 : 140;
    const fGeo = new THREE.BufferGeometry();
    const fPos = new Float32Array(FN * 3);
    const fCol = new Float32Array(FN * 3);
    const fPh = new Float32Array(FN);
    for (let i = 0; i < FN; i++) {
      fPos[i * 3] = (Math.random() - 0.5) * 24;
      fPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
      fCol[i * 3] = 0.7 + Math.random() * 0.3;
      fCol[i * 3 + 1] = 0.9 + Math.random() * 0.1;
      fCol[i * 3 + 2] = 0.9;
      fPh[i] = Math.random() * Math.PI * 2;
    }
    fGeo.setAttribute("position", new THREE.BufferAttribute(fPos, 3));
    fGeo.setAttribute("color", new THREE.BufferAttribute(fCol, 3));
    fGeo.userData.ph = fPh;
    const foam = new THREE.Points(
      fGeo,
      new THREE.PointsMaterial({
        size: 0.14,
        vertexColors: true,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    foam.position.y = -0.55;
    scene.add(foam);

    // Particles
    const PN = MOBILE ? 400 : 900;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(PN * 3);
    const pCol = new Float32Array(PN * 3);
    const pVel = new Float32Array(PN);
    const pPh = new Float32Array(PN);
    const C1 = new THREE.Color("#00a8a8");
    const C2 = new THREE.Color("#1e6fd9");
    const C3 = new THREE.Color("#a8dadc");
    for (let i = 0; i < PN; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 26;
      pPos[i * 3 + 1] = Math.random() * 5 - 0.6;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 20;
      const cc = C1.clone()
        .lerp(C2, Math.random())
        .lerp(C3, Math.random() * 0.3);
      pCol[i * 3] = cc.r;
      pCol[i * 3 + 1] = cc.g;
      pCol[i * 3 + 2] = cc.b;
      pVel[i] = 0.005 + Math.random() * 0.012;
      pPh[i] = Math.random() * Math.PI * 2;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const parts = new THREE.Points(pGeo, pMat);
    scene.add(parts);

    // Bubbles
    const BN = 55;
    const bGeo = new THREE.BufferGeometry();
    const bPos = new Float32Array(BN * 3);
    const bCol = new Float32Array(BN * 3);
    const bPh = new Float32Array(BN);
    for (let i = 0; i < BN; i++) {
      bPos[i * 3] = (Math.random() - 0.5) * 22;
      bPos[i * 3 + 1] = -4 - Math.random() * 3;
      bPos[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
      bCol[i * 3] = 0.3 + Math.random() * 0.3;
      bCol[i * 3 + 1] = 0.6 + Math.random() * 0.4;
      bCol[i * 3 + 2] = 0.9;
      bPh[i] = Math.random() * Math.PI * 2;
    }
    bGeo.setAttribute("position", new THREE.BufferAttribute(bPos, 3));
    bGeo.setAttribute("color", new THREE.BufferAttribute(bCol, 3));
    const bMat = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bubbles = new THREE.Points(bGeo, bMat);
    scene.add(bubbles);

    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;

    window.addEventListener("mousemove", (e) => {
      mx = (e.clientX / W - 0.5) * 2;
      my = (e.clientY / H - 0.5) * 2;
    });

    window.addEventListener(
      "touchmove",
      (e) => {
        if (!e.touches[0]) return;
        mx = (e.touches[0].clientX / W - 0.5) * 2;
        my = (e.touches[0].clientY / H - 0.5) * 2;
      },
      { passive: true }
    );

    // Wave canvas animation
    const waveCanvasElement = document.createElement("canvas");
    waveCanvasElement.width = 200;
    waveCanvasElement.height = 22;
    let wt = 0;

    function drawWL() {
      const wctx = waveCanvasElement.getContext("2d");
      if (!wctx) return;
      wctx.clearRect(0, 0, 200, 22);
      wctx.beginPath();
      for (let x = 0; x <= 200; x++) {
        const y =
          11 +
          Math.sin((x / 200) * Math.PI * 5 + wt) * 4.5 +
          Math.sin((x / 200) * Math.PI * 9 + wt * 1.4) * 2;
        x === 0 ? wctx.moveTo(x, y) : wctx.lineTo(x, y);
      }
      wctx.strokeStyle = "rgba(0,168,168,0.9)";
      wctx.lineWidth = 1.3;
      wctx.stroke();
      wt += 0.045;
      requestAnimationFrame(drawWL);
    }
    drawWL();

    function eio(t) {
      t = Math.max(0, Math.min(1, t));
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    let done = false;

    // Show UI elements after delay
    setTimeout(() => {
      const brandEl = document.getElementById("loader-brand");
      const subEl = document.getElementById("loader-sub");
      const wcEl = document.getElementById("loader-wc");
      const bwEl = document.getElementById("loader-bw");
      const pctEl = document.getElementById("loader-pct");

      if (brandEl) brandEl.classList.add("v");
      if (subEl) subEl.classList.add("v");
      if (wcEl) wcEl.classList.add("v");
      if (bwEl) bwEl.classList.add("v");
      if (pctEl) pctEl.classList.add("v");
    }, 220);

    // Progress bar simulation
    let prog = 0;
    const pInt = setInterval(() => {
      prog += 1.5 + Math.random() * 2.8;
      if (prog >= 100) {
        prog = 100;
        clearInterval(pInt);
      }
      const r = Math.round(prog);
      const barEl = document.getElementById("loader-bar");
      const pctEl = document.getElementById("loader-pct");
      if (barEl) barEl.style.width = r + "%";
      if (pctEl) pctEl.textContent = r + "%";
    }, 55);

    // Finish loading
    setTimeout(() => {
      done = true;
      setIsLoading(false);
      const loaderEl = document.getElementById("loader-main");
      if (loaderEl) loaderEl.classList.add("out");
      setTimeout(() => {
        setShowWelcome(true);
      }, 800);
    }, 3500);

    const animate = () => {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      tmx += (mx - tmx) * 0.04;
      tmy += (my - tmy) * 0.04;

      // Ocean animation
      const pa = oGeo.attributes.position.array;
      for (let i = 0; i < posAttr.count; i++) {
        const x = pa[i * 3];
        const z = pa[i * 3 + 2];
        pa[i * 3 + 1] =
          baseY[i] +
          Math.sin(x * 0.38 + t * 1.15) * 0.3 +
          Math.sin(z * 0.3 + t * 0.85) * 0.24 +
          Math.sin((x + z) * 0.22 + t * 1.4) * 0.16 +
          Math.sin(x * 0.55 - t * 0.7) * 0.1 +
          Math.cos((x - z) * 0.18 + t * 0.9) * 0.12 +
          tmx * Math.sin(x * 0.15 + t) * 0.07 +
          tmy * Math.cos(z * 0.15 + t) * 0.07;
      }
      oGeo.attributes.position.needsUpdate = true;
      oGeo.computeVertexNormals();

      // Foam animation
      const fp = fGeo.attributes.position.array;
      const fph = fGeo.userData.ph;
      for (let i = 0; i < FN; i++) {
        const fx = fp[i * 3];
        const fz = fp[i * 3 + 2];
        fp[i * 3 + 1] =
          Math.sin(fx * 0.38 + t * 1.15 + fph[i]) * 0.3 +
          Math.sin(fz * 0.3 + t * 0.85 + fph[i]) * 0.24 +
          Math.sin((fx + fz) * 0.22 + t * 1.4) * 0.16 +
          0.06;
      }
      fGeo.attributes.position.needsUpdate = true;

      // Particles animation
      const pp = pGeo.attributes.position.array;
      for (let i = 0; i < PN; i++) {
        pp[i * 3 + 1] += pVel[i];
        pp[i * 3] += Math.sin(t * 0.6 + pPh[i]) * 0.003;
        pp[i * 3 + 2] += Math.cos(t * 0.5 + pPh[i]) * 0.003;
        if (pp[i * 3 + 1] > 4.5) {
          pp[i * 3 + 1] = -0.6;
          pp[i * 3] = (Math.random() - 0.5) * 26;
          pp[i * 3 + 2] = (Math.random() - 0.5) * 20;
        }
      }
      pGeo.attributes.position.needsUpdate = true;

      // Bubbles animation
      const bp = bGeo.attributes.position.array;
      for (let i = 0; i < BN; i++) {
        bp[i * 3 + 1] += 0.007 + Math.sin(bPh[i]) * 0.003;
        bp[i * 3] += Math.sin(t * 0.4 + bPh[i]) * 0.004;
        if (bp[i * 3 + 1] > 0.4) {
          bp[i * 3 + 1] = -4 - Math.random() * 3;
          bp[i * 3] = (Math.random() - 0.5) * 22;
        }
      }
      bGeo.attributes.position.needsUpdate = true;

      // Lighting animation
      tealL.position.x = Math.sin(t * 0.5) * 5;
      tealL.position.z = Math.cos(t * 0.4) * 5 + 2;
      blueL.position.x = Math.cos(t * 0.35) * 4;
      blueL.position.z = Math.sin(t * 0.45) * 4 + 2;
      tealL.intensity = 3.5 + Math.sin(t * 1.2) * 0.7;

      // Camera animation
      camera.position.x += (tmx * 1.3 - camera.position.x) * 0.025;
      camera.position.y = 4.0 - tmy * 0.55 + Math.sin(t * 0.3) * 0.08;
      camera.lookAt(0, 0.2, 0);

      // Opacity animation
      const p1 = eio(Math.min(t / 1.0, 1));
      const p2 = eio(Math.min(Math.max(t - 0.3, 0) / 1.2, 1));
      const p3 = eio(Math.min(Math.max(t - 0.5, 0) / 1.0, 1));
      if (!done) {
        oMat.opacity = p1 * 0.92;
        foam.material.opacity = p2 * 0.45;
        pMat.opacity = p3 * 0.72;
        bMat.opacity = p3 * 0.38;
      } else {
        const ep = eio(Math.min(Math.max(t - 3.5, 0) / 0.9, 1));
        oMat.opacity = Math.max(0, 0.92 - ep);
        foam.material.opacity = Math.max(0, 0.45 - ep * 0.45);
        pMat.opacity = Math.max(0, 0.72 - ep);
        bMat.opacity = Math.max(0, 0.38 - ep * 0.38);
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const newW = window.innerWidth;
      const newH = window.innerHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", null);
      window.removeEventListener("touchmove", null);
    };
  }, []);

  if (!isLoading && !showWelcome) {
    setTimeout(() => onComplete?.(), 100);
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        id="loader-canvas"
        style={{
          position: "fixed",
          inset: 0,
          display: "block",
          zIndex: 100,
        }}
      />

      <div
        id="loader-main"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "opacity 1.2s ease",
          opacity: 1,
        }}
        className="loader-out"
      >
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          <div
            id="loader-brand"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(16px, 3vw, 26px)",
              letterSpacing: "0.34em",
              textTransform: "uppercase",
              color: "#A8DADC",
              opacity: 0,
              transform: "translateY(14px)",
              transition: "opacity 0.8s, transform 0.8s",
            }}
          >
            Nexus Ocean AI
          </div>
          <div
            id="loader-sub"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "clamp(9px, 1.2vw, 11px)",
              letterSpacing: "0.22em",
              color: "#00A8A8",
              opacity: 0,
              transform: "translateY(8px)",
              transition: "opacity 0.7s 0.2s, transform 0.7s 0.2s",
            }}
          >
            // intelligence beneath the surface
          </div>
          <div
            id="loader-wc"
            style={{
              height: "22px",
              opacity: 0,
              transition: "opacity 0.5s 0.35s",
            }}
          />
          <div
            id="loader-bw"
            style={{
              width: "clamp(130px, 26vw, 240px)",
              height: "1.5px",
              background: "rgba(168, 218, 220, 0.1)",
              borderRadius: "2px",
              overflow: "hidden",
              opacity: 0,
              transition: "opacity 0.5s 0.45s",
            }}
          >
            <div
              id="loader-bar"
              style={{
                height: "100%",
                width: "0%",
                background: "linear-gradient(90deg, #00A8A8, #1E6FD9)",
                transition: "width 0.07s linear",
              }}
            />
          </div>
          <div
            id="loader-pct"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.15em",
              color: "rgba(168, 218, 220, 0.45)",
              opacity: 0,
              transition: "opacity 0.5s 0.55s",
            }}
          >
            0%
          </div>
        </div>
      </div>

      {showWelcome && (
        <div
          id="hp"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "26px",
            background: "#03111f",
            opacity: 1,
            pointerEvents: "all",
            transition: "opacity 1s ease",
            animation: "fadeIn 1s ease",
          }}
        >
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(26px, 5vw, 54px)",
              letterSpacing: "0.04em",
              color: "#fff",
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            Welcome to
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #00A8A8, #1E6FD9)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Nexus Ocean AI
            </span>
          </h1>
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "clamp(9px, 1.2vw, 11px)",
              letterSpacing: "0.2em",
              color: "#A8DADC",
              opacity: 0.45,
            }}
          >
            // DEEP INTELLIGENCE. FLUID BY NATURE.
          </p>
          <button
            onClick={() => onComplete?.()}
            style={{
              marginTop: "8px",
              padding: "12px 32px",
              border: "1px solid rgba(0, 168, 168, 0.35)",
              borderRadius: "4px",
              background: "transparent",
              color: "#00A8A8",
              fontFamily: "'Space Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.18em",
              cursor: "pointer",
              transition: "background 0.3s, border-color 0.3s",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(0, 168, 168, 0.1)";
              e.target.style.borderColor = "#00A8A8";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.borderColor = "rgba(0, 168, 168, 0.35)";
            }}
          >
            ⤴ ENTER
          </button>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Mono&display=swap');
        
        #loader-main.out {
          opacity: 0;
          pointer-events: none;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        #loader-brand.v {
          opacity: 1;
          transform: translateY(0);
        }

        #loader-sub.v {
          opacity: 0.65;
          transform: translateY(0);
        }

        #loader-wc.v {
          opacity: 0.5;
        }

        #loader-bw.v {
          opacity: 1;
        }

        #loader-pct.v {
          opacity: 1;
        }
      `}</style>
    </>
  );
}
