import { Article, MarketIndex } from '../types/editorial';

export const ARTICLES: Article[] = [
  {
    id: 'electric-corridors-north-sea',
    section: 'Business',
    kicker: 'Maritime Trade',
    title: 'Inside the Quiet Reinvention of Europe’s Short-Sea Freight Corridors',
    deck: 'Battery-hybrid cargo vessels and automated shore-charging berths are redrawing shipping economics between Rotterdam, Oslo, and Hamburg.',
    author: 'Elena Lindholm',
    authorRole: 'Senior Trade Correspondent',
    date: 'December 21, 2026',
    readTime: '7 min read',
    location: 'Rotterdam',
    image: '/src/assets/images/hero_lead_dispatch_1797885738354.jpg',
    imageAlt: 'Electric cargo vessel entering a northern European port terminal at blue hour',
    figureCaption: 'Fig. 1 — A short-sea electric freighter arriving at the Maasvlakte berth ahead of dawn turnaround operations.',
    featuredTier: 'lead',
    paragraphs: [
      'Just before six in the morning, a 110-meter cargo carrier glided past the outer breakwater at Rotterdam with scarcely a ripple across the harbor. No diesel exhaust rose over the container stacks; only the faint hum of stern thrusters accompanied the vessel as an articulated arm descended from the quay to lock into its bow charging port.',
      'For decades, maritime decarbonization appeared trapped between prohibitive fuel costs and the sheer physics of transoceanic voyages. Yet along the dense regional routes linking northern European ports, a quieter shift has already crossed into commercial viability. Short-sea operators have realized that predictable 180-nautical-mile schedules allow containerized battery packs to swap in less time than it takes gantry cranes to clear the forward hold.',
      'Port authorities from Antwerp to Gothenburg have responded with coordinated infrastructure investments totaling €4.2 billion over the past three years. Rather than waiting for a single global fuel standard, municipal utilities have wired high-voltage industrial corridors straight onto working piers, pairing offshore wind surplus with overnight vessel charging.',
      'Early ledger results from three participating freight consortiums show operating margins narrowing toward parity with conventional marine gasoil once carbon levies and reduced engine maintenance are accounted for. Chief engineers report moving parts down by nearly forty percent, shifting harbor crews from mechanical overhauls toward predictive diagnostics and grid load balancing.',
      'Analysts caution that long-haul Pacific and Atlantic liners remain years away from similar breakthroughs. Even so, regional shipping carries more than one-third of Europe’s intra-continental freight tonnage—making the quiet harbor at blue hour a practical blueprint for industrial logistics worldwide.'
    ],
    pullQuote: {
      text: 'The breakthrough was not inventing a miracle fuel, but synchronizing port timetables with the real rhythm of regional grids.',
      attribution: 'Henrik Lindqvist, Chief Operations Officer, Nordic Berth Authority'
    },
    marginNotes: [
      {
        label: 'Capital outlay',
        text: '€4.2B committed across six northern European port terminals since 2024.'
      },
      {
        label: 'Turnaround window',
        text: 'Average containerized battery swap completes in 22 minutes during cargo unloading.'
      },
      {
        label: 'Share of volume',
        text: 'Short-sea corridors account for 34% of intra-European freight tonnage.'
      }
    ]
  },
  {
    id: 'central-bank-capital-discipline',
    section: 'Business',
    kicker: 'Capital Markets',
    title: 'Corporate Treasuries Shift From Cheap Debt to Balance-Sheet Endurance',
    deck: 'After a decade of ultra-low financing, chief financial officers across Frankfurt, London, and Tokyo are rebuilding cash buffers and lengthening maturities.',
    author: 'Marcus Bennett',
    authorRole: 'Financial Desk Editor',
    date: 'December 21, 2026',
    readTime: '6 min read',
    location: 'London',
    image: '/src/assets/images/feature_business_grid_1797885739819.jpg',
    imageAlt: 'Financial district glass atrium at crisp morning golden hour with commuters walking across limestone paving',
    figureCaption: 'Fig. 2 — Morning arrivals outside the European clearing district, where long-dated bond issuance rose sharply this quarter.',
    featuredTier: 'secondary',
    paragraphs: [
      'Across major boardrooms, the vocabulary of corporate finance has undergone a measured reset. Where executive briefings once centered on leverage efficiency and rapid share repurchases, quarterly calls now emphasize liquidity runways, staggered debt walls, and supplier solvency.',
      'Global investment-grade issuers raised $1.4 trillion in maturities extending beyond ten years during 2026, locking in predictable financing costs despite borrowing rates remaining well above pre-pandemic averages. Treasurers argue that certainty has become more valuable than marginal basis-point savings.',
      'Institutional investors have largely welcomed the restraint. Pension funds and insurers seeking durable yield have absorbed longer offerings steadily, rewarding disciplined capital allocation with tighter credit spreads compared to highly leveraged peers.'
    ],
    pullQuote: {
      text: 'Endurance is no longer treated as an idle cash drag; boards view it as strategic optionality when cycles turn.',
      attribution: 'Claire Moreau, Head of Global Credit Strategy'
    },
    marginNotes: [
      {
        label: 'Issuance shift',
        text: 'Ten-year-plus investment-grade issuance reached $1.4T globally in 2026.'
      },
      {
        label: 'Refinancing trend',
        text: 'Median corporate debt maturity expanded from 5.8 to 7.4 years.'
      }
    ]
  },
  {
    id: 'high-altitude-optics-atacama',
    section: 'Science',
    kicker: 'Astrophysics',
    title: 'Precision Mirrors at 5,000 Meters Open a Clearer Window Into Early Galaxies',
    deck: 'An international team of optical engineers completes final alignment on a segmented mirror array designed to cancel atmospheric distortion in real time.',
    author: 'Dr. Priya Nair',
    authorRole: 'Science & Research Correspondent',
    date: 'December 20, 2026',
    readTime: '5 min read',
    location: 'Paranal',
    image: '/src/assets/images/feature_science_lab_1797885739917.jpg',
    imageAlt: 'Segmented optical telescope mirror inside a modern high-altitude desert observatory dome',
    figureCaption: 'Fig. 3 — Hexagonal mirror segments reflecting cool dawn light before calibration begins.',
    featuredTier: 'secondary',
    paragraphs: [
      'Before sunrise breaks across the arid plateau, technicians seal the observatory dome against stray desert dust and verify micron-level alignment across thirty-six hexagonal mirror segments. Each glass facet sits atop actuators capable of adjusting its tilt a thousand times per second.',
      'Paired with laser guide stars projected into the upper atmosphere, the adaptive optics assembly compensates for subtle temperature ripples long before starlight reaches the imaging spectrograph. Early calibration frames show angular resolution rivaling smaller orbital observatories—at a fraction of the launch expense.',
      'Observing schedules for the coming spring prioritize faint chemical signatures in exoplanet atmospheres and the formation of heavy elements inside galaxies observed less than a billion years after the cosmic dawn.'
    ],
    pullQuote: {
      text: 'Ground-based glass paired with live computation lets us repaint the sky clear every millisecond.',
      attribution: 'Dr. Tomas Herrera, Lead Optical Systems Engineer'
    },
    marginNotes: [
      {
        label: 'Elevation',
        text: 'Located at 5,050 meters where atmospheric water vapor remains below 1 millimeter.'
      },
      {
        label: 'Control speed',
        text: 'Actuators update mirror curvature at 1,000 Hz during clear-sky observation.'
      }
    ]
  },
  {
    id: 'architecture-of-quiet-galleries',
    section: 'Culture',
    kicker: 'Architecture & Art',
    title: 'Why Contemporary Museums Are Returning to Daylight and Quiet Proportions',
    deck: 'A new wave of gallery renovations in Basel, Kyoto, and Chicago rejects spectacle in favor of raw limestone, acoustic stillness, and slow viewing.',
    author: 'Hannah Okafor',
    authorRole: 'Architecture Critic',
    date: 'December 20, 2026',
    readTime: '6 min read',
    location: 'Basel',
    image: '/src/assets/images/feature_culture_museum_1797885739627.jpg',
    imageAlt: 'Contemporary concrete gallery with natural skylight illuminating a carved travertine sculpture and a solitary visitor',
    figureCaption: 'Fig. 4 — Diffused overhead louvers cast even winter daylight across the permanent stone gallery.',
    featuredTier: 'secondary',
    paragraphs: [
      'After twenty years dominated by cantilevered titanium facades and theatrical multimedia halls, museum directors are quietly commissioning something far rarer: stillness. Across three continents, newly reopened wings are stripping back false walls and artificial spotlights to let calibrated north light wash directly across concrete and travertine.',
      'Curators report that visitors respond immediately to reduced visual noise. Average dwell time in daylight-balanced galleries increased significantly compared with adjacent projection rooms, suggesting audiences increasingly seek unhurried contemplation rather than relentless stimulation.',
      'Architects designing the latest generation of civic spaces speak less about iconic silhouettes and more about acoustic absorption, thermal mass, and sightlines that allow a solitary sculpture to breathe inside an uncluttered frame.'
    ],
    pullQuote: {
      text: 'The most generous thing a museum can offer today is an unhurried hour under honest light.',
      attribution: 'Sabine Keller, Chief Curator of Modern Sculpture'
    },
    marginNotes: [
      {
        label: 'Lighting ratio',
        text: 'Automated ceiling louvers hold illuminance steady between 150 and 220 lux.'
      },
      {
        label: 'Visitor study',
        text: 'Average dwell time per room rose 42% after acoustic plaster renovations.'
      }
    ]
  },
  {
    id: 'north-sea-grid-accord',
    section: 'World',
    kicker: 'Special Report',
    title: 'The Sea That Became a Shared Powerhouse',
    deck: 'Nine coastal nations are knitting isolated offshore wind arrays into a single subsea transmission mesh engineered to balance winter demand across Europe.',
    author: 'Julian Mercer',
    authorRole: 'Chief International Correspondent',
    date: 'December 19, 2026',
    readTime: '9 min read',
    location: 'Esbjerg',
    image: '/src/assets/images/spotlight_energy_essay_1797885740909.jpg',
    imageAlt: 'Aerial view of geometric white offshore wind turbines across a slate-blue sea under overcast clouds',
    figureCaption: 'Fig. 5 — Offshore turbine arrays connected to a shared high-voltage direct-current converter hub.',
    featuredTier: 'spotlight',
    paragraphs: [
      'Seen from 3,000 feet above the North Sea, the white rows of turbines appear almost serene, spaced with geometric discipline against slate water. Beneath the surface, however, lies one of the most ambitious civil engineering agreements since the construction of continental rail networks.',
      'Historically, offshore wind farms sent power down radial cables straight to a single national shoreline. When wind speeds surged in one region and lulled in another, grid operators were forced to curtail clean output or burn reserve gas. The newly ratified meshed grid interconnects national clusters through multi-terminal subsea hubs, allowing surplus electricity to route dynamically toward whichever coast faces peak evening load.',
      'Diplomacy proved every bit as complex as marine cable laying. Engineers, customs authorities, and energy regulators spent four years drafting unified pricing formulas and joint maintenance protocols covering cross-border outages and maritime fishing lanes.',
      'As winter demand nears seasonal highs, dispatch data from the first interconnected hub demonstrates a marked drop in curtailment. Energy ministers describe the corridor not merely as a climate initiative, but as a structural pillar of regional economic security.'
    ],
    pullQuote: {
      text: 'Wind never stops everywhere at once across a basin this wide—you only need the cables and treaties to share it.',
      attribution: 'Maren Solberg, Director of European Grid Coordination'
    },
    marginNotes: [
      {
        label: 'Participating nations',
        text: 'Nine coastal signatories harmonizing technical codes and balancing markets.'
      },
      {
        label: 'Planned capacity',
        text: '65 gigawatts of interconnected offshore generation targeted by 2030.'
      },
      {
        label: 'Curtailment drop',
        text: 'Initial multi-terminal tests reduced wasted peak output by 28%.'
      }
    ]
  },
  {
    id: 'quiet-diplomacy-municipal-treaties',
    section: 'World',
    kicker: 'Foreign Affairs',
    title: 'How Mid-Sized Cities Are Forging Pragmatic Water and Transit Pacts',
    deck: 'While multilateral summits stall on procedural language, municipal coalitions are signing binding engineering compacts on water reuse and electric rail.',
    author: 'David Kowalski',
    authorRole: 'Diplomatic Correspondent',
    date: 'December 19, 2026',
    readTime: '5 min read',
    location: 'Vienna',
    image: '/src/assets/images/feature_world_diplomacy_1797885739166.jpg',
    imageAlt: 'Two diplomats walking beneath a neoclassical stone colonnade after rain in soft overcast light',
    figureCaption: 'Fig. 6 — Representatives exiting afternoon technical talks at the civic courtyard in Vienna.',
    featuredTier: 'standard',
    paragraphs: [
      'Away from televised summit halls, city engineers and transit commissioners have become some of the most effective negotiators in international affairs. Meeting in smaller regional assemblies, mayors from thirty-eight European and Mediterranean municipalities have finalized standardized procurement agreements covering stormwater capture and rolling-stock interoperability.',
      'By pooling order books across borders, participating cities trimmed unit manufacturing costs for electric commuter trains by nearly fourteen percent while accelerating delivery queues. Shared legal templates also cut environmental permitting timelines without weakening local public review.',
      'Foreign-policy scholars note that municipal cooperation thrives precisely because its outcomes remain immediately visible on neighborhood streets—measured in punctual departures, cleaner reservoirs, and balanced municipal budgets.'
    ],
    pullQuote: {
      text: 'Cities cannot afford rhetorical stalemates; the morning train still has to leave the depot at five-thirty.',
      attribution: 'Lorenzo Ferri, Deputy Mayor for Urban Infrastructure'
    },
    marginNotes: [
      {
        label: 'Coalition size',
        text: '38 municipalities across 11 countries sharing technical procurement standards.'
      },
      {
        label: 'Cost impact',
        text: 'Joint tenders reduced electric rail unit costs by roughly 14%.'
      }
    ]
  },
  {
    id: 'semiconductor-packaging-shift',
    section: 'Business',
    kicker: 'Industrial Policy',
    title: 'Beyond Lithography: Why Advanced Packaging Defines the Next Decade of Chips',
    deck: 'As shrinking individual transistors grows costlier, foundries compete on vertical stacking, thermal substrates, and optical interconnects.',
    author: 'Kenji Takahashi',
    authorRole: 'Technology & Industry Reporter',
    date: 'December 18, 2026',
    readTime: '6 min read',
    location: 'Osaka',
    featuredTier: 'standard',
    paragraphs: [
      'For forty years, progress in computing followed a single rhythm: carve smaller lines onto silicon wafers. Today, the most decisive gains in performance per watt increasingly take place after the wafer leaves the lithography scanner, inside precision assembly halls dedicated to advanced packaging.',
      'By bonding specialized chiplets side by side and vertically with microscopic copper pillars, manufacturers avoid the steep defect rates of monolithic dies while customizing memory bandwidth for specific industrial workloads. Glass-core substrates—flatter and more thermally stable than organic boards—are emerging as the next competitive frontier.',
      'Equipment suppliers in Japan, the Netherlands, and the United States report multi-year order backlogs for bonding tools, underscoring how tightly hardware supply chains remain interwoven despite ongoing regional diversification.'
    ],
    pullQuote: {
      text: 'Packaging used to be the final footnote of chipmaking. Now it is where system architecture is won.',
      attribution: 'Naomi Sato, Principal Materials Analyst'
    },
    marginNotes: [
      {
        label: 'Power savings',
        text: 'Short-distance chiplet interconnects cut data-movement energy by up to 35%.'
      },
      {
        label: 'Lead times',
        text: 'Next-generation bonding machines currently carry 18-month backlogs.'
      }
    ]
  },
  {
    id: 'restoring-coastal-kelp-forests',
    section: 'Science',
    kicker: 'Marine Ecology',
    title: 'Mapping the Quiet Recovery of Cold-Water Kelp Beds Along the Atlantic Shelf',
    deck: 'Five-year acoustic and satellite surveys reveal native marine forests rebounding in protected tidal corridors where bottom trawling paused.',
    author: 'Dr. Sofia Almeida',
    authorRole: 'Environment Correspondent',
    date: 'December 18, 2026',
    readTime: '5 min read',
    location: 'Bergen',
    featuredTier: 'standard',
    paragraphs: [
      'Dense underwater canopies of sugar kelp act as quiet nurseries for coastal biodiversity while dampening storm surges before they strike rocky shorelines. Over the past two decades, warming currents and heavy seabed disturbance shrank mapped beds across parts of the North Atlantic.',
      'New sonar transects compiled by marine biologists between Scotland and western Norway offer cautious encouragement. Inside sheltered reserves where seafloor disturbance ceased five years ago, kelp canopy density expanded steadily—bringing measurable rebounds in juvenile cod and crustacean populations.',
      'Researchers stress that recovery varies sharply by local current and water clarity, making high-resolution seasonal mapping essential before extrapolating regional gains.'
    ],
    pullQuote: {
      text: 'When you remove chronic physical disturbance from a healthy coastline, biology remembers how to rebuild remarkably quickly.',
      attribution: 'Dr. Ingrid Halvorsen, Marine Ecosystem Lead'
    },
    marginNotes: [
      {
        label: 'Survey window',
        text: 'Compiled from 140 seasonal sonar transects gathered between 2021 and 2026.'
      },
      {
        label: 'Key takeaway',
        text: 'Protected tidal channels showed higher juvenile fish density across three consecutive winters.'
      }
    ]
  },
  {
    id: 'independent-bookshops-revival',
    section: 'Culture',
    kicker: 'Print & Literature',
    title: 'The Quiet Economics Behind the Return of Neighborhood Reading Rooms',
    deck: 'Small independent bookstores across major cities report resilient foot traffic by pairing curated backlists with evening lectures and archival editions.',
    author: 'Claire Deschamps',
    authorRole: 'Books & Essays Editor',
    date: 'December 17, 2026',
    readTime: '4 min read',
    location: 'Paris',
    featuredTier: 'standard',
    paragraphs: [
      'Contrary to decades of forecasts predicting the disappearance of printed books, independent bookshops in dense urban neighborhoods are opening reading rooms faster than closures have occurred over the past three years. Proprietors attribute the stability to ruthless curation rather than sheer inventory scale.',
      'Instead of attempting to rival online warehouses on discount pricing, successful shops function as civic living rooms: hosting intimate translator conversations, maintaining deep backlists in history and design, and printing clothbound house editions that reward repeated visits.',
      'Publishers confirm that mid-list nonfiction and translated literary fiction perform disproportionately well through physical discovery, where a handwritten shelf note still moves more copies than algorithmic promotion.'
    ],
    pullQuote: {
      text: 'Readers rarely ask us for more choice. They come looking for someone whose judgment they trust.',
      attribution: 'Antoine Laurent, Owner, Librairie du Nord'
    },
    marginNotes: [
      {
        label: 'Industry trend',
        text: 'Translated literary fiction sales rose 19% through independent channels this year.'
      }
    ]
  },
  {
    id: 'urban-timber-codes-updated',
    section: 'Culture',
    kicker: 'Urbanism',
    title: 'Why Mid-Rise Mass Timber Apartments Are Clearing Fire and Acoustic Codes',
    deck: 'Updated structural standards allow architects to build quiet ten-story residential blocks with prefabricated cross-laminated spruce.',
    author: 'Owen Pritchard',
    authorRole: 'Built Environment Reporter',
    date: 'December 16, 2026',
    readTime: '5 min read',
    location: 'Zurich',
    featuredTier: 'standard',
    paragraphs: [
      'Inside a fabrication hall outside Zurich, robotic saws mill cross-laminated spruce panels down to millimeter tolerances before shipping flat-packed floors directly to urban building sites. What once required noisy concrete pours across six months now assembles quietly with small timber crews in weeks.',
      'Full-scale furnace and acoustic trials conducted by European building institutes resolved longstanding skepticism from insurers and municipal fire marshals. Encapsulated timber assemblies performed predictably under prolonged heat while meeting strict apartment-to-apartment sound isolation thresholds.',
      'Urban planners see the material as a pragmatic complement—not a wholesale replacement—for steel and concrete, particularly when adding infill housing atop existing masonry foundations.'
    ],
    pullQuote: {
      text: 'Precision factory joinery brings cabinet-making discipline to the scale of a city block.',
      attribution: 'Lukas Meyer, Structural Timber Architect'
    },
    marginNotes: [
      {
        label: 'Schedule gain',
        text: 'Prefabricated timber cores cut average on-site structural erection time by 38%.'
      }
    ]
  },
  {
    id: 'spot-etf-liquidity-shifts',
    section: 'Crypto',
    kicker: 'Crypto & Trading',
    title: 'How Spot Crypto ETFs Are Reshaping 24/7 Liquidity and Market Structure',
    deck: 'Institutional desks, overnight arbitrageurs, and basis traders are compressing volatility windows around traditional equity close times.',
    author: 'Marcus Bennett',
    authorRole: 'Financial & Digital Assets Editor',
    date: 'December 21, 2026',
    readTime: '5 min read',
    location: 'London',
    image: '/src/assets/images/crypto_trading_desk_1797889742039.jpg',
    imageAlt: 'Institutional trading floor at dawn with monitors displaying clean candlestick and orderbook charts',
    figureCaption: 'Fig. 7 — Cross-asset desks tracking spot ETF inflows alongside weekend perpetual futures spreads.',
    featuredTier: 'standard',
    paragraphs: [
      'For more than a decade, digital asset trading followed its own rhythm: relentless weekend swings, fragmented exchange orderbooks, and sharp funding-rate squeezes driven largely by retail leverage. The steady expansion of regulated spot ETFs has introduced a new structural anchor into that 24/7 market.',
      'Market makers in London, Chicago, and Singapore now run tight basis trades linking exchange-listed shares to underlying spot liquidity. As a result, a growing share of daily price discovery clusters around traditional closing auctions and macro data releases—bringing crypto correlations closer to broader risk assets during major policy shifts.',
      'Active traders say the shift rewards discipline over raw leverage. While parabolic single-hour spikes still emerge during unexpected headlines, deep orderbooks across top pairs now absorb larger institutional clips with far less slippage than in previous market cycles.'
    ],
    pullQuote: {
      text: 'The market did not stop running 24/7—it simply gained an institutional clock sitting right in the middle of the week.',
      attribution: 'Devon Patel, Head of Digital Asset Execution'
    },
    marginNotes: [
      {
        label: 'Liquidity shift',
        text: 'Orderbook depth within 1% of mid-price on major spot pairs rose 46% year over year.'
      },
      {
        label: 'Trading behavior',
        text: 'Largest daily volume windows now concentrate between London open and New York ETF settlement.'
      }
    ]
  },
  {
    id: 'institutional-custody-bitcoin-treasuries',
    section: 'Crypto',
    kicker: 'Digital Assets',
    title: 'Inside the New Wave of Audited Vault Custody for Crypto Treasuries',
    deck: 'Hardware security modules, multi-party signing policies, and real-time proof-of-reserve checks are becoming baseline rules for corporate holders.',
    author: 'Elena Lindholm',
    authorRole: 'Senior Trade Correspondent',
    date: 'December 20, 2026',
    readTime: '4 min read',
    location: 'Zurich',
    image: '/src/assets/images/bitcoin_custody_vault_1797889742019.jpg',
    imageAlt: 'High-contrast view of brushed aluminum hardware security modules inside a concrete Swiss custody vault',
    figureCaption: 'Fig. 8 — Air-gapped signing hardware inside a regulated European digital asset custody facility.',
    featuredTier: 'standard',
    paragraphs: [
      'After years of costly exchange failures and hot-wallet breaches, corporate treasuries and asset managers entering digital markets insist on bank-grade custody controls before allocating capital. Specialized vaults in Zurich, Frankfurt, and Singapore have responded with strict operational blueprints.',
      'Modern setups split cryptographic signing authority across geographically distributed hardware security modules, requiring independent quorum approvals and time-locked withdrawal queues. Rather than trusting opaque monthly statements, auditors increasingly verify on-chain wallet balances programmatically.',
      'Retail investors are feeling the ripple effect too. Self-custody hardware tools have simplified recovery flows, while regulated platforms face heightened pressure to segregate customer assets cleanly from proprietary trading desks.'
    ],
    pullQuote: {
      text: 'Security stopped being a technical footnote—it is now the primary competitive edge in digital asset finance.',
      attribution: 'Lukas Meyer, Custody Architecture Auditor'
    },
    marginNotes: [
      {
        label: 'Control standard',
        text: 'Multi-region quorum signing and 24-hour time locks are now standard for institutional cold storage.'
      }
    ]
  },
  {
    id: 'pk-fintech-raast-growth',
    section: 'Crypto',
    region: 'Pakistan',
    kicker: 'Pakistan · Digital Finance',
    title: 'Instant Payments and Regulated Digital Asset Frameworks Gain Momentum in Pakistan',
    deck: 'Founders in Karachi, Lahore, and Islamabad are building compliant remittance rails as local retail interest in fintech and crypto regulation climbs.',
    author: 'Zainab Qureshi',
    authorRole: 'South Asia Business Reporter',
    date: 'December 21, 2026',
    readTime: '4 min read',
    location: 'Karachi',
    image: '/src/assets/images/feature_business_grid_1797885739819.jpg',
    imageAlt: 'Modern glass financial district building at sunrise representing growing fintech infrastructure',
    featuredTier: 'standard',
    paragraphs: [
      'A new wave of software engineers and fintech founders across Karachi, Lahore, and Islamabad is focusing on lower-cost cross-border remittances and instant merchant settlement. With smartphone adoption steadily rising among younger professionals, digital wallets are quickly replacing cash-heavy workflows.',
      'Industry groups report growing policy dialogue around clear licensing paths for digital asset exchanges and consumer safeguards, aiming to reduce peer-to-peer fraud while keeping startup innovation onshore.',
      'Remote tech exporters say faster settlement pipelines and clearer tax guidance would unlock significant foreign exchange inflows for independent developers and small agencies.'
    ],
    pullQuote: {
      text: 'Young builders are no longer waiting for legacy infrastructure—they are designing mobile-first finance from the ground up.',
      attribution: 'Tariq Siddiqui, Fintech Policy Analyst'
    },
    marginNotes: [
      {
        label: 'Region',
        text: 'Pakistan — covering Karachi, Lahore, and Islamabad startup corridors.'
      }
    ]
  },
  {
    id: 'in-upi-global-corridors',
    section: 'Business',
    region: 'India',
    kicker: 'India · Payments & Trade',
    title: 'India Expands Real-Time Cross-Border Payments and Domestic Solar Rail Projects',
    deck: 'Faster bilateral QR payment links and electrified freight corridors are boosting small exporters and regional logistics networks across major metros.',
    author: 'Rohan Mehta',
    authorRole: 'India Markets Correspondent',
    date: 'December 21, 2026',
    readTime: '4 min read',
    location: 'Mumbai',
    featuredTier: 'standard',
    paragraphs: [
      'Real-time payment networks linking India with partner hubs in Asia and the Middle East are cutting settlement times from days to seconds for travelers and small merchants.',
      'Meanwhile, logistics operators report steady cost drops along newly electrified freight spurs connecting western ports to inland manufacturing clusters, paired with rooftop solar installations across major rail stations.',
      'Economists expect small-business exporters and independent digital creators to see the fastest day-to-day gains from lower FX friction and steadier delivery schedules.'
    ],
    pullQuote: {
      text: 'Low-friction payments change how quickly small cities plug into global trade.',
      attribution: 'Ananya Verma, Payments Infrastructure Researcher'
    },
    marginNotes: [
      {
        label: 'Region',
        text: 'India — digital payments and industrial corridor expansion.'
      }
    ]
  },
  {
    id: 'us-grid-modernization-trading',
    section: 'World',
    region: 'United States',
    kicker: 'United States · Economy',
    title: 'Regional Power Grids Race to Keep Up With New Data Centers and Factory Builds',
    deck: 'Utilities across Texas, Virginia, and the Midwest are pairing battery storage with faster permitting to handle surging industrial electricity demand.',
    author: 'Claire Moreau',
    authorRole: 'North America Desk',
    date: 'December 20, 2026',
    readTime: '5 min read',
    location: 'Chicago',
    featuredTier: 'standard',
    paragraphs: [
      'State utility commissions across the United States are rewriting decade-old transmission schedules as new data centers and chip plants request gigawatts of steady capacity.',
      'Grid operators say large-scale battery storage and automated demand-response programs are helping bridge peak evening loads while longer high-voltage lines move through permitting.',
      'Market analysts tracking energy and equity sectors note that grid equipment suppliers have seen multi-year order backlogs expand sharply across regional hubs.'
    ],
    pullQuote: {
      text: 'Transmission capacity has become the defining bottleneck for modern industrial growth.',
      attribution: 'David Morales, Grid Strategy Director'
    },
    marginNotes: [
      {
        label: 'Region',
        text: 'United States — national energy and manufacturing updates.'
      }
    ]
  },
  {
    id: 'uk-london-digital-bonds',
    section: 'Crypto',
    region: 'United Kingdom',
    kicker: 'United Kingdom · Markets',
    title: 'London Clearing Houses Test Tokenized Government Bonds for Faster Settlement',
    deck: 'UK financial regulators and institutional banks are piloting same-day digital gilt issuance to trim back-office clearing friction.',
    author: 'Marcus Bennett',
    authorRole: 'Financial & Digital Assets Editor',
    date: 'December 20, 2026',
    readTime: '4 min read',
    location: 'London',
    featuredTier: 'standard',
    paragraphs: [
      'Major clearing banks in London are expanding live sandbox trials for tokenized bonds, testing whether shared ledgers can safely shrink collateral settlement windows without sacrificing audit oversight.',
      'Regulators emphasize that institutional-grade digital assets must meet the same investor-protection and segregation rules governing traditional debt markets.',
      'Traders say even modest reductions in overnight collateral lockups free billions in balance-sheet liquidity across European desks.'
    ],
    pullQuote: {
      text: 'Same-day settlement is quiet plumbing work, yet it reshapes how capital moves across London.',
      attribution: 'Oliver Grant, Fixed Income Strategist'
    },
    marginNotes: [
      {
        label: 'Region',
        text: 'United Kingdom — London capital markets & digital asset regulation.'
      }
    ]
  },
  {
    id: 'uae-dubai-digital-hubs',
    section: 'Science',
    region: 'UAE',
    kicker: 'UAE · Innovation',
    title: 'Dubai and Abu Dhabi Expand Autonomous Transit Corridors and Crypto Sandbox Hubs',
    deck: 'Coordinated testing permits are drawing electric mobility teams, climate researchers, and regulated Web3 firms to the Gulf region.',
    author: 'Nadia Al-Mansoor',
    authorRole: 'Gulf & Technology Reporter',
    date: 'December 19, 2026',
    readTime: '4 min read',
    location: 'Dubai',
    featuredTier: 'standard',
    paragraphs: [
      'City planners in Dubai and Abu Dhabi are allocating dedicated evening lanes for autonomous shuttle pilots while upgrading solar charging canopies across public transit stations.',
      'Alongside urban mobility work, licensing agencies continue refining structured regulatory frameworks designed to attract compliant crypto custody firms, fintech builders, and research labs.',
      'Founders relocating engineering teams point to fast licensing cycles and direct flight connectivity between Europe, South Asia, and East Africa.'
    ],
    pullQuote: {
      text: 'Clear test rules give hardware and fintech teams a predictable runway to prove ideas safely.',
      attribution: 'Karim Haddad, Mobility Innovation Lead'
    },
    marginNotes: [
      {
        label: 'Region',
        text: 'UAE — Dubai & Abu Dhabi technology and digital finance hub.'
      }
    ]
  }
];

export const MARKET_INDICES: MarketIndex[] = [
  { symbol: 'STOXX 600', name: 'Europe Broad', value: '524.18', change: '+0.42%', direction: 'up' },
  { symbol: 'S&P 500', name: 'US Large Cap', value: '6,042.65', change: '+0.28%', direction: 'up' },
  { symbol: 'NIKKEI 225', name: 'Tokyo Index', value: '39,814.20', change: '-0.19%', direction: 'down' },
  { symbol: 'BRENT', name: 'North Sea Crude', value: '$73.84', change: '-0.64%', direction: 'down' },
  { symbol: 'EUR / USD', name: 'Spot Rate', value: '1.0842', change: '+0.15%', direction: 'up' }
];
