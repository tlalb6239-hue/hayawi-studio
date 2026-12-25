
import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment, Float } from "@react-three/drei";

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
      <planeGeometry args={[14, 12]} />
      <meshStandardMaterial color="#171514" roughness={0.65} />
    </mesh>
  );
}

function Room() {
  return (
    <group>
      <Floor />
      <mesh position={[0, 3, -5.8]} receiveShadow>
        <boxGeometry args={[14, 6, 0.2]} />
        <meshStandardMaterial color="#17191f" />
      </mesh>
      <mesh position={[-6.9, 3, 0]} receiveShadow>
        <boxGeometry args={[0.2, 6, 11.6]} />
        <meshStandardMaterial color="#202027" />
      </mesh>
      <mesh position={[6.9, 3, 0]} receiveShadow>
        <boxGeometry args={[0.2, 6, 11.6]} />
        <meshStandardMaterial color="#202027" />
      </mesh>
      <mesh position={[0, 6, 0]}>
        <boxGeometry args={[14, 0.2, 11.6]} />
        <meshStandardMaterial color="#101116" />
      </mesh>
      <mesh position={[0, 0.05, -5.65]}>
        <boxGeometry args={[12, 0.08, 0.08]} />
        <meshStandardMaterial color="#d6ad58" emissive="#b47c26" emissiveIntensity={1.5} />
      </mesh>
    </group>
  );
}

function Desk() {
  return (
    <group position={[0, 0, -2.5]}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[4.8, 0.15, 1.6]} />
        <meshStandardMaterial color="#211a17" roughness={0.3} />
      </mesh>

      {[-2.15, 2.15].map((x) => (
        <mesh key={x} position={[x, 0.52, 0]}>
          <boxGeometry args={[0.12, 1.05, 1.2]} />
          <meshStandardMaterial color="#282a30" metalness={0.6} />
        </mesh>
      ))}

      <mesh position={[0, 1.19, 0]}>
        <boxGeometry args={[4.85, 0.025, 1.65]} />
        <meshStandardMaterial color="#d6ad58" metalness={0.65} />
      </mesh>

      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[1.6, 0.05, 0.5]} />
        <meshStandardMaterial color="#101116" />
      </mesh>
    </group>
  );
}

function Monitor({ position, rotation = [0, 0, 0], width = 1.25 }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[width, 0.85, 0.09]} />
        <meshStandardMaterial color="#08090c" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.052]}>
        <planeGeometry args={[width - 0.09, 0.75]} />
        <meshBasicMaterial color="#101c27" />
      </mesh>
      <mesh position={[0, -0.49, -0.02]}>
        <cylinderGeometry args={[0.045, 0.045, 0.35, 12]} />
        <meshStandardMaterial color="#8d7548" metalness={0.8} />
      </mesh>
      <mesh position={[0, -0.67, -0.02]}>
        <boxGeometry args={[0.5, 0.04, 0.35]} />
        <meshStandardMaterial color="#8d7548" metalness={0.8} />
      </mesh>
    </group>
  );
}

function Screens() {
  return (
    <group>
      <Monitor position={[-1.35, 2.15, -3.15]} rotation={[0, 0.08, 0]} />
      <Monitor position={[0, 2.15, -3.15]} width={1.55} />
      <Monitor position={[1.35, 2.15, -3.15]} rotation={[0, -0.08, 0]} />
    </group>
  );
}

function Keyboard() {
  return (
    <group position={[0, 1.3, -1.95]}>
      <mesh>
        <boxGeometry args={[1.45, 0.06, 0.42]} />
        <meshStandardMaterial color="#08090c" />
      </mesh>
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 13 }).map((_, c) => (
          <mesh key={`${r}-${c}`} position={[-0.65 + c * 0.108, 0.04, -0.14 + r * 0.09]}>
            <boxGeometry args={[0.075, 0.025, 0.055]} />
            <meshStandardMaterial color="#b28c48" emissive="#b28c48" emissiveIntensity={0.12} />
          </mesh>
        ))
      )}
    </group>
  );
}

function Chair() {
  return (
    <group position={[0, 0, 0.1]}>
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[1.05, 0.18, 0.9]} />
        <meshStandardMaterial color="#15171d" roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.55, -0.35]}>
        <boxGeometry args={[1.05, 1.25, 0.2]} />
        <meshStandardMaterial color="#1c1e25" />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.8, 16]} />
        <meshStandardMaterial color="#b28c48" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.1, 5]} />
        <meshStandardMaterial color="#17191f" />
      </mesh>
    </group>
  );
}

function Camera({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.65, 0.42, 0.38]} />
        <meshStandardMaterial color="#111318" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0.25]}>
        <cylinderGeometry args={[0.2, 0.2, 0.25, 32]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#252a30" metalness={0.9} />
      </mesh>
      <mesh position={[0, 0, 0.39]}>
        <circleGeometry args={[0.12, 32]} />
        <meshStandardMaterial color="#142c45" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function Tripod() {
  return (
    <group position={[-4, 0, -0.4]}>
      <mesh position={[0, 1.6, 0]}>
        <cylinderGeometry args={[0.045, 0.06, 2.8, 12]} />
        <meshStandardMaterial color="#252930" metalness={0.8} />
      </mesh>
      {[0, 2.1, 4.2].map((a) => (
        <mesh key={a} position={[Math.sin(a) * 0.45, 0.8, Math.cos(a) * 0.45]} rotation={[0, 0, 0.25]}>
          <cylinderGeometry args={[0.025, 0.04, 1.65, 8]} />
          <meshStandardMaterial color="#30343b" metalness={0.8} />
        </mesh>
      ))}
      <Camera position={[0, 3.1, 0]} />
    </group>
  );
}

function Softbox({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.8, 1.25, 0.18]} />
        <meshStandardMaterial color="#17191e" />
      </mesh>
      <mesh position={[0, 0, 0.1]}>
        <planeGeometry args={[0.7, 1.15]} />
        <meshBasicMaterial color="#fff0cc" />
      </mesh>
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.025, 0.04, 2.4, 8]} />
        <meshStandardMaterial color="#282b31" metalness={0.8} />
      </mesh>
    </group>
  );
}

function Microphone() {
  return (
    <group position={[2.1, 1.3, -1.7]}>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.055, 0.07, 0.42, 16]} />
        <meshStandardMaterial color="#111318" metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#b18a49" metalness={0.7} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.6, 8]} />
        <meshStandardMaterial color="#b18a49" />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[0.55, 0.035, 0.3]} />
        <meshStandardMaterial color="#252830" />
      </mesh>
    </group>
  );
}

function Shelf() {
  return (
    <group position={[-5.8, 2.1, -2.5]}>
      <mesh>
        <boxGeometry args={[0.8, 2.5, 2.7]} />
        <meshStandardMaterial color="#14161b" />
      </mesh>
      {[-0.8, 0, 0.8].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[0.95, 0.07, 2.75]} />
          <meshStandardMaterial color="#a47d3c" metalness={0.55} />
        </mesh>
      ))}
      {[-0.75, 0, 0.75].map((z) => (
        <mesh key={z} position={[0.02, 0.15, z]}>
          <boxGeometry args={[0.25, 0.55, 0.35]} />
          <meshStandardMaterial color="#34343a" />
        </mesh>
      ))}
    </group>
  );
}

function StudioScene() {
  return (
    <>
      <color attach="background" args={["#090a0e"]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 8, 5]} intensity={2} castShadow />
      <pointLight position={[0, 4, -3]} color="#d6ad58" intensity={40} distance={10} />
      <pointLight position={[-5, 3, 1]} color="#9b263a" intensity={25} distance={9} />
      <pointLight position={[5, 3, 1]} color="#315b91" intensity={20} distance={9} />

      <Room />
      <Desk />
      <Screens />
      <Keyboard />
      <Chair />
      <Tripod />
      <Softbox position={[-3, 2.8, -2]} />
      <Softbox position={[4.5, 2.8, -1.8]} />
      <Microphone />
      <Shelf />

      <mesh position={[0, 1.2, -4.9]}>
        <boxGeometry args={[2.2, 0.8, 0.04]} />
        <meshStandardMaterial color="#090a0e" />
      </mesh>

      <mesh position={[0, 1.2, -4.86]}>
        <boxGeometry args={[2.05, 0.66, 0.02]} />
        <meshBasicMaterial color="#16140f" />
      </mesh>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.45} scale={15} blur={2.5} />
      <Environment preset="city" />

      <OrbitControls
        makeDefault
        target={[0, 1.5, -1]}
        minDistance={5}
        maxDistance={17}
        maxPolarAngle={Math.PI / 2.05}
        minPolarAngle={0.3}
        enableDamping
      />
    </>
  );
}

export default function App() {
  const [showInfo, setShowInfo] = useState(true);

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">D</span>
          <div>
            <h1>DARK STUDIO</h1>
            <p>CREATIVE SPACE · 3D EXPERIENCE</p>
          </div>
        </div>
        <div className="live"><span /> STUDIO ONLINE</div>
      </header>

      <section className="intro">
        <span className="eyebrow">YOUR PRIVATE CREATIVE WORLD</span>
        <h2>مساحتك الخاصة <span>للإبداع.</span></h2>
        <p>استكشف استوديو التصوير والمونتاج ثلاثي الأبعاد.</p>
      </section>

      <section className="scene">
        <Canvas shadows camera={{ position: [9, 7, 11], fov: 42 }}>
          <StudioScene />
        </Canvas>

        <div className="scene-label">
          <span>01 / MAIN STUDIO</span>
          <span>360° INTERACTIVE VIEW</span>
        </div>

        <div className="scene-help">
          اسحب لاستكشاف الغرفة · قرّب وأبعد بإصبعين
        </div>
      </section>

      <section className="equipment">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE EQUIPMENT</span>
            <h2>عالم الأدوات</h2>
          </div>
          <span className="count">STUDIO COLLECTION / 06</span>
        </div>

        <div className="equipment-grid">
          {[
            ["01", "VIDEO EDITING", "محطة المونتاج", "شاشات وحاسوب احترافي"],
            ["02", "CAMERA GEAR", "معدات التصوير", "كاميرات وعدسات وحوامل"],
            ["03", "LIGHTING", "منظومة الإضاءة", "Softbox وإضاءة سينمائية"],
            ["04", "AUDIO SYSTEM", "معدات الصوت", "مايكروفونات وسماعات"],
            ["05", "WORKSPACE", "منطقة العمل", "مكتب وكرسي احترافي"],
            ["06", "STUDIO DESIGN", "الديكور", "تصميم وإضاءة داخلية"]
          ].map((item) => (
            <article className="equipment-card" key={item[0]}>
              <span>{item[0]}</span>
              <small>{item[1]}</small>
              <h3>{item[2]}</h3>
              <p>{item[3]}</p>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <span>DARK STUDIO © 2026</span>
        <span>MADE FOR CREATIVITY.</span>
      </footer>
    </main>
  );
}
