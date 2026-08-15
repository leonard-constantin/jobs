import { useMemo, useState } from 'react'

const domains = ['Number', 'Algebra', 'Functions', 'Geometry', 'Trigonometry', 'Statistics', 'Probability']
const keyConcepts = ['Change', 'Logic', 'Relationships']
const relatedConceptOptions = [
  'Model',
  'Representation',
  'Quantity',
  'Pattern',
  'Equivalence',
  'Simplification',
  'Generalisation',
  'Space',
  'Measurement',
  'System',
  'Justification',
]
const globalContexts = [
  'Scientific and technical innovation',
  'Globalisation and sustainability',
  'Fairness and development',
  'Orientation in space and time',
  'Identities and relationships',
  'Personal and cultural expression',
]
const yearLevels = ['MYP 1', 'MYP 2', 'MYP 3', 'MYP 4', 'MYP 5']

const seededExamples = [
  {
    domain: 'Statistics',
    keyConcept: 'Relationships',
    relatedConcepts: ['Representation', 'System', 'Justification'],
    globalContext: 'Globalisation and sustainability',
    yearLevel: 'MYP 3',
    topic: 'urban heatwaves and cooling centers',
  },
  {
    domain: 'Algebra',
    keyConcept: 'Change',
    relatedConcepts: ['Pattern', 'Generalisation', 'Simplification'],
    globalContext: 'Scientific and technical innovation',
    yearLevel: 'MYP 2',
    topic: 'battery life optimization in mobile devices',
  },
  {
    domain: 'Geometry',
    keyConcept: 'Relationships',
    relatedConcepts: ['Space', 'Measurement', 'Model'],
    globalContext: 'Orientation in space and time',
    yearLevel: 'MYP 4',
    topic: 'walkable city design around schools',
  },
  {
    domain: 'Functions',
    keyConcept: 'Logic',
    relatedConcepts: ['Model', 'Representation', 'Generalisation'],
    globalContext: 'Fairness and development',
    yearLevel: 'MYP 5',
    topic: 'progressive taxation and income bands',
  },
  {
    domain: 'Trigonometry',
    keyConcept: 'Relationships',
    relatedConcepts: ['Space', 'Measurement', 'Justification'],
    globalContext: 'Scientific and technical innovation',
    yearLevel: 'MYP 4',
    topic: 'satellite dish alignment for communications',
  },
  {
    domain: 'Probability',
    keyConcept: 'Logic',
    relatedConcepts: ['System', 'Quantity', 'Justification'],
    globalContext: 'Identities and relationships',
    yearLevel: 'MYP 2',
    topic: 'sports analytics and team selection',
  },
]

const domainTemplates = {
  Number: {
    coreSkill: 'number sense, proportional reasoning, and precise computation',
    factualStem: 'What numerical patterns and quantities are most visible in',
    conceptualStem: 'How can numerical structure reveal hidden trends in',
    debatableStem: 'To what extent should numerical evidence guide decisions about',
    tasks: [
      'Create a scaled infographic using authentic data and justify every numerical choice.',
      'Run a proportional reasoning workshop to compare competing claims from different sources.',
      'Design a calculator-free challenge that tests estimation, magnitude, and efficiency of methods.',
    ],
  },
  Algebra: {
    coreSkill: 'symbolic manipulation, equivalence, and generalized relationships',
    factualStem: 'Which variables best describe the changing conditions in',
    conceptualStem: 'How do algebraic representations make complex systems in {topic} manageable?',
    debatableStem: 'When does simplifying an algebraic model of {topic} become too reductive?',
    tasks: [
      'Build linear and non-linear expressions from scenario data and compare model fit.',
      'Translate verbal policy statements into inequalities and solve feasible solution sets.',
      'Debate two algebraic models for the same scenario and defend one with evidence.',
    ],
  },
  Functions: {
    coreSkill: 'interpreting rate of change, behavior of graphs, and model validity',
    factualStem: 'What does the graph of key variables tell us about',
    conceptualStem: 'How do function families shape the way we interpret growth and decline in {topic}?',
    debatableStem: 'Which function type gives the fairest representation of change in {topic}?',
    tasks: [
      'Model a dataset with two function types and evaluate residuals.',
      'Create a “graph story” presentation linking domain/range to real constraints.',
      'Run a decision simulation where students choose interventions based on function behavior.',
    ],
  },
  Geometry: {
    coreSkill: 'spatial reasoning, geometric proof, and measurement precision',
    factualStem: 'Which geometric constraints are essential when planning',
    conceptualStem: 'How does geometric structure influence what is possible in {topic}?',
    debatableStem: 'Should efficiency or equity take priority when geometric design choices affect {topic}?',
    tasks: [
      'Prototype two geometric layouts and compare area, perimeter, and accessibility outcomes.',
      'Use coordinate geometry to justify placement decisions in a scaled plan.',
      'Create a design brief with geometric evidence and a defended recommendation.',
    ],
  },
  Trigonometry: {
    coreSkill: 'angle relationships, trigonometric ratios, and modeling periodic phenomena',
    factualStem: 'What measurable angles and distances drive technical decisions in',
    conceptualStem: 'How do trigonometric relationships increase precision when solving challenges in {topic}?',
    debatableStem: 'How much precision is necessary before trigonometric modeling of {topic} becomes impractical?',
    tasks: [
      'Collect field measurements and calculate inaccessible heights or distances.',
      'Compare sine/cosine model outputs against direct measurements for reliability.',
      'Develop a troubleshooting guide for common trigonometric modeling errors.',
    ],
  },
  Statistics: {
    coreSkill: 'data representation, distribution analysis, and evidence-based inference',
    factualStem: 'What does available data show about current patterns in',
    conceptualStem: 'How can statistical summaries both clarify and distort understanding of {topic}?',
    debatableStem: 'When should policy decisions on {topic} rely on statistical evidence versus lived experience?',
    tasks: [
      'Curate a dataset, choose visualizations, and justify representation choices.',
      'Compare measures of center and spread to evaluate competing narratives.',
      'Write a short evidence memo recommending an action based on statistical reasoning.',
    ],
  },
  Probability: {
    coreSkill: 'probabilistic reasoning, risk analysis, and interpretation of uncertainty',
    factualStem: 'What outcomes and likelihoods can be identified in',
    conceptualStem: 'How does probability help us make rational decisions under uncertainty in {topic}?',
    debatableStem: 'Should low-probability, high-impact risks in {topic} drive major planning decisions?',
    tasks: [
      'Construct sample spaces and tree diagrams for realistic decision pathways.',
      'Use simulation to estimate long-run frequencies and compare with theoretical values.',
      'Create a risk briefing that communicates uncertainty clearly to non-specialist audiences.',
    ],
  },
}

function formatTemplate(template, topic) {
  return template.includes('{topic}') ? template.replaceAll('{topic}', topic) : `${template} ${topic}?`
}

function buildOutput(config) {
  const template = domainTemplates[config.domain]
  const relatedText = config.relatedConcepts.length ? config.relatedConcepts.join(', ') : 'Model'

  return {
    unitTitle: `${config.yearLevel} ${config.domain}: ${toTitleCase(config.topic)} Through ${config.globalContext}`,
    statementOfInquiry: `By exploring ${config.domain.toLowerCase()} through ${config.topic}, learners understand that ${config.keyConcept.toLowerCase()} emerges when ${relatedText.toLowerCase()} are used to model authentic systems in ${config.globalContext.toLowerCase()}.`,
    factualQuestion: formatTemplate(template.factualStem, config.topic),
    conceptualQuestion: formatTemplate(template.conceptualStem, config.topic),
    debatableQuestion: formatTemplate(template.debatableStem, config.topic),
    tasks: template.tasks,
    rigourParagraph: `This unit preserves mathematical rigour by anchoring every lesson in fixed ${config.domain.toLowerCase()} objectives—${template.coreSkill}. Context is used as the lens, not the endpoint: students must still apply formal notation, justify methods, test validity, and evaluate limitations of their models. The dynamic framing raises relevance without diluting disciplinary depth, ensuring transfer-ready understanding across new scenarios.`,
  }
}

function toTitleCase(value) {
  return value
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function App() {
  const defaultExample = seededExamples[0]

  const [domain, setDomain] = useState(defaultExample.domain)
  const [keyConcept, setKeyConcept] = useState(defaultExample.keyConcept)
  const [relatedConcepts, setRelatedConcepts] = useState(defaultExample.relatedConcepts)
  const [globalContext, setGlobalContext] = useState(defaultExample.globalContext)
  const [yearLevel, setYearLevel] = useState(defaultExample.yearLevel)
  const [topic, setTopic] = useState(defaultExample.topic)

  const [output, setOutput] = useState(() => buildOutput(defaultExample))

  const formState = { domain, keyConcept, relatedConcepts, globalContext, yearLevel, topic }

  const comparisonTopics = useMemo(() => {
    const alternatives = [
      'climate migration trends',
      'AI adoption in classrooms',
      'public transport efficiency',
      'food security in urban areas',
      'esports performance analysis',
    ]

    const base = [topic, ...alternatives.filter((item) => item !== topic)]
    return base.slice(0, 3)
  }, [topic])

  function toggleRelatedConcept(concept) {
    setRelatedConcepts((current) =>
      current.includes(concept) ? current.filter((entry) => entry !== concept) : [...current, concept],
    )
  }

  function handleGenerate() {
    setOutput(buildOutput(formState))
  }

  function handleReset() {
    setDomain(defaultExample.domain)
    setKeyConcept(defaultExample.keyConcept)
    setRelatedConcepts(defaultExample.relatedConcepts)
    setGlobalContext(defaultExample.globalContext)
    setYearLevel(defaultExample.yearLevel)
    setTopic(defaultExample.topic)
    setOutput(buildOutput(defaultExample))
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Prototype for leadership demo</p>
        <h1>Dynamic MYP Maths Curriculum Mapper</h1>
      </header>

      <main className="main-layout">
        <section className="panel form-panel">
          <h2>Inputs</h2>

          <label>
            Maths domain
            <select value={domain} onChange={(event) => setDomain(event.target.value)}>
              {domains.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          <label>
            MYP key concept
            <select value={keyConcept} onChange={(event) => setKeyConcept(event.target.value)}>
              {keyConcepts.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend>Related concepts</legend>
            <div className="chips">
              {relatedConceptOptions.map((concept) => (
                <button
                  key={concept}
                  type="button"
                  className={`chip ${relatedConcepts.includes(concept) ? 'selected' : ''}`}
                  onClick={() => toggleRelatedConcept(concept)}
                >
                  {concept}
                </button>
              ))}
            </div>
          </fieldset>

          <label>
            Global context
            <select value={globalContext} onChange={(event) => setGlobalContext(event.target.value)}>
              {globalContexts.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          <label>
            Year level
            <select value={yearLevel} onChange={(event) => setYearLevel(event.target.value)}>
              {yearLevels.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          <label>
            Current real-world topic or global event
            <input
              type="text"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              placeholder="e.g. wildfire preparedness"
            />
          </label>

          <div className="actions">
            <button type="button" className="primary" onClick={handleGenerate}>
              Generate unit framing
            </button>
            <button type="button" className="ghost" onClick={handleReset}>
              Reset to example
            </button>
          </div>

          <div className="seeded-examples">
            <h3>Seeded examples</h3>
            <ul>
              {seededExamples.map((example) => (
                <li key={`${example.domain}-${example.topic}`}>
                  <strong>{example.domain}</strong> — {example.topic}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="panel output-panel">
          <h2>Generated Curriculum Output</h2>
          <article>
            <h3>Unit title</h3>
            <p>{output.unitTitle}</p>
          </article>
          <article>
            <h3>Statement of inquiry</h3>
            <p>{output.statementOfInquiry}</p>
          </article>
          <article>
            <h3>Inquiry questions</h3>
            <p><strong>Factual:</strong> {output.factualQuestion}</p>
            <p><strong>Conceptual:</strong> {output.conceptualQuestion}</p>
            <p><strong>Debatable:</strong> {output.debatableQuestion}</p>
          </article>
          <article>
            <h3>Sample lesson/task ideas</h3>
            <ol>
              {output.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ol>
          </article>
          <article>
            <h3>How rigour stays intact</h3>
            <p>{output.rigourParagraph}</p>
          </article>

          <article className="comparison">
            <h3>Comparison: same maths domain, different contexts</h3>
            <div className="comparison-grid">
              {comparisonTopics.map((comparisonTopic) => {
                const comparisonOutput = buildOutput({ ...formState, topic: comparisonTopic })
                return (
                  <section key={comparisonTopic} className="comparison-card">
                    <h4>{toTitleCase(comparisonTopic)}</h4>
                    <p><strong>Title:</strong> {comparisonOutput.unitTitle}</p>
                    <p><strong>Conceptual:</strong> {comparisonOutput.conceptualQuestion}</p>
                  </section>
                )
              })}
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}

export default App
