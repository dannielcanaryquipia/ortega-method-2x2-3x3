import { HashRouter, Routes, Route, NavLink, Link, useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { VStack } from "@astryxdesign/core/Stack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Icon } from "@astryxdesign/core/Icon";
import { themes, defaultThemeSlug } from "./astryx-themes.js";
import { useEffect, useRef, useState } from "react";
import { MagnifyingGlass, List, X, GearSix } from "@phosphor-icons/react";
import { SETS } from "./data/sets.js";
import { ORTEGA_STEPS } from "./data/ortega.js";
import { CF_PHASES } from "./data/cornersFirst.js";
import BootLoader from "./components/BootLoader.jsx";
import { useThemeMode } from "./lib/themeMode.js";
import Home from "./pages/Home.jsx";
import Notation from "./pages/Notation.jsx";
import AlgSet from "./pages/AlgSet.jsx";
import Search from "./pages/Search.jsx";
import CasePage from "./pages/CasePage.jsx";
import CubeTimer from "./pages/CubeTimer.jsx";
import Settings from "./pages/Settings.jsx";
import Lesson from "./pages/Lesson.jsx";
import Trainer from "./pages/Trainer.jsx";
import MyMethod from "./pages/MyMethod.jsx";
import PracticePlan from "./pages/PracticePlan.jsx";
import CfSolve from "./pages/CfSolve.jsx";

function SearchBox() {
  const nav = useNavigate();
  const loc = useLocation();
  const [params] = useSearchParams();
  const [q, setQ] = useState(loc.pathname === "/search" ? params.get("q") || "" : "");
  const ref = useRef(null);
  useEffect(() => { if (loc.pathname !== "/search") setQ(""); }, [loc.pathname]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "/" && !e.target.closest("input, textarea")) { e.preventDefault(); ref.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const go = (v) => { setQ(v); nav(v ? `/search?q=${encodeURIComponent(v)}` : "/search", { replace: loc.pathname === "/search" }); };
  return (
    <label className="search">
      <Icon icon={MagnifyingGlass} size="sm" aria-hidden="true" />
      <input ref={ref} value={q} onChange={(e) => go(e.target.value)} placeholder="Search cases or algs" aria-label="Search all algorithms" />
      <kbd>/</kbd>
    </label>
  );
}

function Shell() {
  const loc = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); setNavOpen(false); }, [loc.pathname]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setNavOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [navOpen]);
  const groups = [
    { label: "2x2 Ortega", steps: [
      { path: "/notation", title: "Notation", sub: "Moves & finger tricks" },
      { path: "/ortega/first-face", title: "First face", sub: "Make the white face" },
      { path: "/ortega/oll", title: "Ortega OLL", sub: "Orient the top" },
      { path: "/ortega/pbl", title: "Ortega PBL", sub: "Permute both layers" },
    ]},
    { label: "3x3 Corners-First", steps: [
      { path: "/cf/about", title: "My method", sub: "Where it came from" },
      { path: "/cf/corners", title: "Corners", sub: "Ortega on a 3x3" },
      { path: "/cf/ud-edges", title: "U/D edges", sub: "White and yellow edges" },
      { path: "/cf/eo", title: "Edge orientation", sub: "Spot flipped edges" },
      { path: "/cf/middle", title: "Middle slices", sub: "Pattern recognition + H moves" },
    ]},
    { label: "Practice", steps: [
      { path: "/solve", title: "Solve", sub: "Any scramble · 2x2 & 3x3" },
      { path: "/practice/plan", title: "Practice plan", sub: "8 weeks to sub-28" },
      { path: "/trainer", title: "Trainer", sub: "Random case drills" },
      { path: "/timer", title: "Timer", sub: "2x2 and 3x3" },
    ]},
  ];
  return (
    <VStack className="shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <VStack as="aside" id="sidebar" className={`side ${navOpen ? "side--open" : ""}`}>
        <HStack className="side__top">
          <NavLink to="/" className="brand" end>
            <img src="favicon.svg" alt="" width="28" height="28" />
            <Text as="span">Corners First</Text>
          </NavLink>
          <button className="side__close" onClick={() => setNavOpen(false)} aria-label="Close menu">
            <Icon icon={X} size="sm" aria-hidden="true" />
          </button>
        </HStack>
        <nav className="path" aria-label="Learning path">
          {groups.map((g) => (
            <VStack key={g.label} gap={1} className="path__group">
              <Text as="span" className="path__group-label">{g.label}</Text>
              {g.steps.map((s, i) => (
                <NavLink key={s.path} to={s.path} className="path__item">
                  <Text as="span" className="path__num">{i + 1}</Text>
                  <Text as="span" className="path__text"><b>{s.title}</b><small>{s.sub}</small></Text>
                </NavLink>
              ))}
            </VStack>
          ))}
        </nav>
        <VStack className="side__bottom">
          <NavLink to="/settings" className="path__item">
            <Text as="span" className="path__num path__num--icon" aria-hidden="true">
              <Icon icon={GearSix} size="sm" />
            </Text>
            <Text as="span" className="path__text"><b>Settings</b><small>About &amp; info</small></Text>
          </NavLink>
        </VStack>
      </VStack>
      {navOpen && <VStack className="scrim" onClick={() => setNavOpen(false)} aria-hidden="true" />}
      <VStack className="main">
        <header className="top">
          <button className="hamburger" onClick={() => setNavOpen(true)} aria-label="Open menu" aria-expanded={navOpen} aria-controls="sidebar">
            <Icon icon={List} size="sm" aria-hidden="true" />
          </button>
          <SearchBox />
        </header>
        <main className="content" id="main-content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/notation" element={<Notation />} />
            <Route path="/ortega/first-face" element={<Lesson step={ORTEGA_STEPS[0]} prev={{ path: "/notation", title: "Notation" }} next={{ path: "/ortega/oll", title: "Ortega OLL" }} />} />
            {SETS.map((s) => <Route key={s.id} path={s.path} element={<AlgSet set={s} />} />)}
            <Route path="/cf/about" element={<MyMethod />} />
            <Route path="/practice/plan" element={<PracticePlan />} />
            <Route path="/solve" element={<CfSolve />} />
            <Route path="/cf/corners" element={<Lesson step={CF_PHASES.find((p) => p.id === "corners")} prev={{ path: "/cf/about", title: "My method" }} next={{ path: "/cf/ud-edges", title: "U/D edges" }} />} />
            <Route path="/cf/ud-edges" element={<Lesson step={CF_PHASES.find((p) => p.id === "ud-edges")} prev={{ path: "/cf/corners", title: "Corners" }} next={{ path: "/cf/eo", title: "Edge orientation" }} />} />
            <Route path="/cf/eo" element={<Lesson step={CF_PHASES.find((p) => p.id === "eo")} prev={{ path: "/cf/ud-edges", title: "U/D edges" }} next={{ path: "/cf/middle", title: "Middle slices" }} />} />
            <Route path="/cf/middle" element={<Lesson step={CF_PHASES.find((p) => p.id === "middle")} prev={{ path: "/cf/eo", title: "Edge orientation" }} next={{ path: "/trainer", title: "Trainer" }} />} />
            <Route path="/trainer" element={<Trainer />} />
            <Route path="/timer" element={<CubeTimer />} />
            <Route path="/search" element={<Search />} />
            <Route path="/case/:id" element={<CasePage />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </VStack>
    </VStack>
  );
}

export default function App() {
  const [booted, setBooted] = useState(false);
  const mode = useThemeMode();
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <LinkProvider component={Link}>
        {booted ? <HashRouter><Shell /></HashRouter> : <BootLoader onDone={() => setBooted(true)} />}
      </LinkProvider>
    </Theme>
  );
}
