// App composition + Tweaks

const DEFAULT_TWEAKS = /*EDITMODE-BEGIN*/{
  "theme": "ember",
  "type": "serif",
  "heroVariant": "drain",
  "heroPanel": "carousel"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(DEFAULT_TWEAKS);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", t.theme === "ember" ? "" : t.theme);
    document.documentElement.setAttribute("data-type", t.type === "serif" ? "" : t.type);
  }, [t.theme, t.type]);

  return (
    <>
      <Nav />
      <main>
        <Hero variant={t.heroVariant} panel={t.heroPanel} />
        <ClientStrip />
        <Services />
        <Products />
        <Work />
        <MissionBand />
        <Process />
        <Voices />
        <Contact />
      </main>
      <Footer />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Hero panel">
          <TweakSelect
            label="Right panel"
            value={t.heroPanel}
            onChange={(v) => setTweak("heroPanel", v)}
            options={[
              { value: "carousel", label: "Carousel — cycle all" },
              { value: "ops", label: "Live Ops — terminal feed" },
              { value: "reclaimed", label: "Reclaimed — big counter" },
              { value: "graph", label: "Orchestration — agent graph" },
              { value: "index", label: "Index — KPI dashboard" },
            ]}
          />
        </TweakSection>
        <TweakSection label="Palette">
          <TweakRadio
            label="Mood"
            value={t.theme}
            onChange={(v) => setTweak("theme", v)}
            options={[
              { value: "ember", label: "Spark" },
              { value: "dusk", label: "Midnight" },
              { value: "spectrum", label: "Spectrum" },
            ]}
          />
        </TweakSection>
        <TweakSection label="Typography">
          <TweakRadio
            label="Display"
            value={t.type}
            onChange={(v) => setTweak("type", v)}
            options={[
              { value: "serif", label: "Serif" },
              { value: "grotesk", label: "Grotesk" },
            ]}
          />
        </TweakSection>
        <TweakSection label="Hero copy">
          <TweakRadio
            label="Headline"
            value={t.heroVariant}
            onChange={(v) => setTweak("heroVariant", v)}
            options={[
              { value: "drain", label: "Drains" },
              { value: "minimal", label: "Less busy" },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
