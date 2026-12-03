/**
 * MAHA ENVIRO SERVICES - Products & Solutions Interactive Manager
 * Features: Category Filtering, Live Search, Product Specs Catalog & Detail Modal
 */

const productsData = [
  {
    id: 'wwtp',
    title: 'WWTP',
    category: 'systems',
    categoryName: 'Treatment Systems',
    shortDesc: 'Advanced wastewater treatment solutions for industrial and municipal applications.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    fullDesc: 'Our Wastewater Treatment Plants (WWTP) integrate primary clarification, advanced biological degradation, and tertiary polishing to treat complex municipal and industrial wastewater streams, meeting stringent environmental standards.',
    specs: [
      'Capacity: 10 KLD to 50 MLD',
      'Technology: Aerobic / Anaerobic / Hybrid',
      'Discharge Standard: Meets CPCB / SPCB criteria',
      'Automation: Fully automated PLC/SCADA options'
    ],
    applications: ['Municipal corporations', 'Industrial clusters', 'Commercial complexes', 'Townships']
  },
  {
    id: 'iwtp',
    title: 'IWTP',
    category: 'systems',
    categoryName: 'Treatment Systems',
    shortDesc: 'Reliable industrial water treatment systems for high-quality process water.',
    image: 'assets/iwtp-plant.jpg',
    fullDesc: 'Industrial Water Treatment Plants (IWTP) engineered specifically for process water demands in pharmaceuticals, power plants, manufacturing, and food processing, ensuring ultra-pure, non-scaling, and demineralized process streams.',
    specs: [
      'Treatment: Filtration, Softening, DM, RO, EDI',
      'Flow Rates: 1 m³/hr to 250 m³/hr',
      'Purity: Up to Ultra-pure (0.055 µS/cm)',
      'Materials: SS316L, High-Grade FRP, UPVC'
    ],
    applications: ['Pharmaceuticals', 'Power Generation', 'Chemical Synthesis', 'Textile Processing']
  },
  {
    id: 'stp',
    title: 'STP',
    category: 'systems',
    categoryName: 'Treatment Systems',
    shortDesc: 'Efficient sewage treatment solutions designed for safe discharge and water reuse.',
    image: 'assets/mbbr-plant.png',
    fullDesc: 'Compact, odor-free Sewage Treatment Plants (STP) using modern biological processes (SBR, MBBR, MBR) designed for recycling sewage into high-grade water suitable for flushing, landscaping, and HVAC cooling towers.',
    specs: [
      'Footprint: 40% more compact than conventional systems',
      'Effluent Quality: BOD < 10 mg/L, TSS < 10 mg/L',
      'Noise & Odor: Sealed aeration with acoustic baffles',
      'Reusability: 100% compliant for non-potable reuse'
    ],
    applications: ['Residential apartments', 'Hotels & resorts', 'Hospitals', 'IT Parks & SEZs']
  },
  {
    id: 'etp',
    title: 'ETP',
    category: 'systems',
    categoryName: 'Treatment Systems',
    shortDesc: 'Industrial effluent treatment systems designed to reduce pollutants and support environmental compliance.',
    image: 'assets/stripping-system.png',
    fullDesc: 'Effluent Treatment Plants (ETP) specifically customized to handle high COD, toxic chemicals, heavy metals, oil & grease, and color. Designed with chemical precipitation, DAF, bio-digestion, and activated carbon polishing.',
    specs: [
      'COD Reduction: Up to 95% efficiency',
      'Heavy Metal Removal: Precipitation down to ppb levels',
      'Custom Dosing: Automated chemical feed systems',
      'Compliance: Guaranteed PCB consent-to-operate parameters'
    ],
    applications: ['Textile & Dyeing', 'Electroplating', 'Automobile Manufacturing', 'Distilleries & Breweries']
  },
  {
    id: 'mbr',
    title: 'MBR',
    category: 'systems',
    categoryName: 'Treatment Systems',
    shortDesc: 'Advanced membrane bioreactor technology for efficient wastewater treatment and water reuse.',
    image: 'https://res.cloudinary.com/su6mq2p5/image/upload/v1793122742/Screenshot_2026-10-27_230843.png',
    fullDesc: 'State-of-the-art Membrane Bioreactor (MBR) combining activated sludge biological breakdown with submerged micro/ultrafiltration membranes. Eliminates secondary clarifiers and yields crystal clear effluent virtually free of suspended solids and bacteria.',
    specs: [
      'Pore Size: 0.04 to 0.1 micron UF membranes',
      'Effluent Turbidity: < 0.2 NTU',
      'Space Saving: Up to 50% land reduction vs conventional',
      'Membrane Life: High durability PVDF hollow fibers'
    ],
    applications: ['High-density residential complexes', 'Pharma API plants', 'Zero-footprint installations']
  },
  {
    id: 'zld',
    title: 'ZLD System',
    category: 'systems',
    categoryName: 'Treatment Systems',
    shortDesc: 'Integrated treatment solutions that maximize water recovery and minimize liquid waste discharge.',
    image: 'assets/zld-system.png',
    fullDesc: 'Comprehensive Zero Liquid Discharge (ZLD) systems that recover up to 98% of industrial wastewater as reusable distillate/permeate and solidify the concentrated salts into dry cake for safe disposal, eliminating environmental discharge entirely.',
    specs: [
      'Water Recovery: 95% - 98%',
      'Train: Pre-treatment -> High Recovery RO -> MEE -> ATFD',
      'Solid Byproduct: Bag-ready dry solid salt cakes',
      'Energy Optimization: Thermal vapor recompression (TVR/MVR)'
    ],
    applications: ['Chemical & Petrochemical', 'Tanneries', 'Zero-Discharge Industrial Corridors']
  },
  {
    id: 'treatment-services',
    title: 'Treatment Services',
    category: 'services',
    categoryName: 'Services',
    shortDesc: 'Comprehensive technical support, plant maintenance, and treatment process optimization.',
    image: 'assets/om-plant.png',
    fullDesc: 'End-to-end operation, maintenance, and chemical treatment services to maximize plant uptime, prevent fouling, optimize energy utilization, and ensure uninterrupted compliance with regulatory authorities.',
    specs: [
      'Support: 24/7 technical callout & emergency visits',
      'Chemical Programs: Antiscalants, biocides, coagulants, polymers',
      'Membrane Care: Scheduled Clean-in-Place (CIP) regimes',
      'Performance Audits: Monthly water quality and mass balance reports'
    ],
    applications: ['Commercial facilities', 'Industrial ETP/STP plants', 'ZLD installations']
  },
  {
    id: 'design-consultancy',
    title: 'Design Consultancy',
    category: 'services',
    categoryName: 'Services',
    shortDesc: 'Expert guidance in treatment plant planning, engineering, and technology selection.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    fullDesc: 'Front-End Engineering and Detailed Engineering Consultancy for water and wastewater treatment infrastructure. From treatability feasibility studies to P&ID preparation, 3D modeling, and equipment procurement specs.',
    specs: [
      'Deliverables: Mass Balance, P&ID, Civil GA Drawings, BOM',
      'Analysis: Water characterization and treatability jar testing',
      'Optimization: CAPEX vs OPEX lifecycle cost benchmarking',
      'Regulatory: Technical documentation for pollution board consents'
    ],
    applications: ['Project EPC developers', 'New industrial plants', 'Municipal tenders']
  },
  {
    id: 'lab-supply',
    title: 'Lab Supply & Training',
    category: 'services',
    categoryName: 'Services',
    shortDesc: 'Laboratory supplies, testing support, and technical training for treatment plant operations.',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
    fullDesc: 'Provision of high-grade analytical laboratory equipment, testing kits, reagents, and certified hands-on training for plant operators to master water analysis, routine testing, and safety protocols.',
    specs: [
      'Supplies: Spectrophotometers, pH/TDS/COD meters, glassware, standard reagents',
      'Testing: Multi-parameter water and wastewater analytical testing',
      'Training Programs: Wastewater microbiology, lab safety, SOP compliance',
      'Certification: Operator proficiency certification on completion'
    ],
    applications: ['In-house industrial labs', 'Plant operators', 'Quality control engineers']
  },
  {
    id: 'revamping-upgrade',
    title: 'Revamping & Upgrade',
    category: 'services',
    categoryName: 'Services',
    shortDesc: 'Modernization of existing treatment plants to improve efficiency, capacity, and performance.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    fullDesc: 'Upgrading under-performing or outdated ETP, STP, and RO plants to double capacity without expanding civil footprint, converting conventional systems to MBR/MBBR, and implementing intelligent automation.',
    specs: [
      'Capacity Boost: 30% - 100% capacity enhancement in existing tanks',
      'Energy Savings: High-efficiency fine bubble diffusers and VFD blowers',
      'Automation: Retrofit PLC touchscreens and online IoT monitoring',
      'Refurbishment: Media change, membrane replacement, pipe retrofitting'
    ],
    applications: ['Aging municipal STPs', 'Expanding industrial units', 'Non-compliant facilities']
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initProductsPage();
});

function initProductsPage() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const categoryBtns = document.querySelectorAll('.category-btn');
  const searchInput = document.getElementById('productSearchInput');
  const countDisplay = document.getElementById('productResultsCount');

  let currentCategory = 'all';
  let searchQuery = '';

  function renderProducts() {
    const filtered = productsData.filter(product => {
      const matchesCategory = currentCategory === 'all' || 
                              product.category === currentCategory || 
                              product.id === currentCategory;
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (countDisplay) {
      countDisplay.innerText = `Showing ${filtered.length} of ${productsData.length} Solutions`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; background: #fff; border-radius: 12px; border: 1px solid #e2e8f0;">
          <div style="font-size: 3rem; color: #94a3b8; margin-bottom: 1rem;"><i class="fa-solid fa-magnifying-glass"></i></div>
          <h4 style="color: #0f172a; margin-bottom: 0.5rem;">No Solutions Found</h4>
          <p style="color: #64748b; margin-bottom: 1.5rem;">Try adjusting your search query or select another category filter.</p>
          <button class="btn btn-outline btn-sm" id="resetFilterBtn">View All Solutions</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetFilterBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          currentCategory = 'all';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          categoryBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-category') === 'all'));
          renderProducts();
        });
      }
      return;
    }

    grid.innerHTML = filtered.map(item => `
      <div class="product-card" data-id="${item.id}">
        <div class="product-img-wrapper">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
          <span class="product-category-tag">${item.categoryName}</span>
        </div>
        <div class="product-card-body">
          <div>
            <h4 class="product-card-title">${item.title}</h4>
            <p class="product-card-desc">${item.shortDesc}</p>
          </div>
          <div style="margin-top: 1rem;">
            <button class="btn btn-outline btn-sm btn-explore-solution" data-id="${item.id}" style="width: 100%;">
              Explore Solution <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Attach click listeners to explore buttons
    grid.querySelectorAll('.btn-explore-solution').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openProductModal(id);
      });
    });
  }

  // Category button click
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      renderProducts();
    });
  });

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderProducts();
    });
  }

  // Initial render
  renderProducts();
}

// Modal open for Product Details
function openProductModal(productId) {
  const product = productsData.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('productDetailModal');
  const titleEl = document.getElementById('productModalTitle');
  const bodyEl = document.getElementById('productModalBody');
  const enquireBtn = document.getElementById('productModalEnquireBtn');

  if (!modal || !titleEl || !bodyEl) return;

  titleEl.innerText = `${product.title} — ${product.categoryName}`;
  bodyEl.innerHTML = `
    <div style="margin-bottom: 1.5rem; border-radius: 8px; overflow: hidden; height: 240px;">
      <img src="${product.image}" alt="${product.title}" style="width: 100%; height: 100%; object-fit: cover;">
    </div>
    <div style="margin-bottom: 1.5rem;">
      <h4 style="color: #0f172a; margin-bottom: 0.5rem;">Overview</h4>
      <p style="color: #475569; line-height: 1.6;">${product.fullDesc}</p>
    </div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1rem;">
      <div style="background: #f8fafc; padding: 1.25rem; border-radius: 8px; border: 1px solid #e2e8f0;">
        <h5 style="color: #0284c7; margin-bottom: 0.75rem; font-size: 0.95rem;">
          <i class="fa-solid fa-sliders"></i> Specifications & Tech
        </h5>
        <ul style="padding-left: 1.25rem; font-size: 0.875rem; color: #475569; display: flex; flex-direction: column; gap: 0.4rem;">
          ${product.specs.map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>
      <div style="background: #f0fdf4; padding: 1.25rem; border-radius: 8px; border: 1px solid #bbf7d0;">
        <h5 style="color: #16a34a; margin-bottom: 0.75rem; font-size: 0.95rem;">
          <i class="fa-solid fa-industry"></i> Ideal Applications
        </h5>
        <ul style="padding-left: 1.25rem; font-size: 0.875rem; color: #475569; display: flex; flex-direction: column; gap: 0.4rem;">
          ${product.applications.map(a => `<li>${a}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;

  if (enquireBtn) {
    enquireBtn.onclick = () => {
      window.ModalManager?.close(modal);
      // If contact page exists, redirect with query param or scroll to form
      const contactUrl = window.location.pathname.includes('contact.html') ? '' : 'contact.html';
      if (contactUrl) {
        window.location.href = `${contactUrl}?service=${encodeURIComponent(product.title)}`;
      } else {
        const select = document.getElementById('enquiryService');
        if (select) {
          select.value = product.title;
        }
        document.getElementById('enquiryForm')?.scrollIntoView({ behavior: 'smooth' });
      }
    };
  }

  window.ModalManager?.open('productDetailModal');
}

window.openProductModal = openProductModal;
window.productsData = productsData;
