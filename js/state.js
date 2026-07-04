// js/state.js - State Management & Database

const RE_OS_STATE_KEY = "RE_OS_DATABASE_V1";

// Default Initial Seed Data
const DEFAULT_SEED_DATA = {
  theme: "dark",
  activePortal: "sales", // sales, admin, vendor, customer
  activeBranch: "Chennai HQ",
  activeUser: {
    name: "Rajesh Kumar",
    role: "Senior Sales Consultant",
    avatar: "RK",
    branch: "Chennai HQ",
    rolePermissions: "Sales Executive"
  },
  branches: ["Chennai HQ", "Bangalore North", "Mumbai West", "Hyderabad Hub"],
  employees: [
    { id: "EMP01", name: "Rajesh Kumar", role: "Senior Sales Consultant", avatar: "RK", branch: "Chennai HQ", commission: 125000, target: 5000000, achieved: 4200000, attendance: "Checked In", gps: { lat: 13.0827, lng: 80.2707, time: "09:15 AM" } },
    { id: "EMP02", name: "Priya Sharma", role: "Branch Manager", avatar: "PS", branch: "Chennai HQ", commission: 210000, target: 8000000, achieved: 7800000, attendance: "Checked In", gps: { lat: 13.0067, lng: 80.2206, time: "09:05 AM" } },
    { id: "EMP03", name: "Vikram Malhotra", role: "Sales Executive", avatar: "VM", branch: "Bangalore North", commission: 85000, target: 4000000, achieved: 3100000, attendance: "On Field", gps: { lat: 12.9716, lng: 77.5946, time: "11:20 AM" } },
    { id: "EMP04", name: "Ananya Rao", role: "Customer Relations Specialist", avatar: "AR", branch: "Chennai HQ", commission: 45000, target: 2000000, achieved: 1800000, attendance: "Checked In", gps: { lat: 13.0827, lng: 80.2707, time: "09:30 AM" } },
    { id: "EMP05", name: "Suresh Pillai", role: "Senior Vendor Liaison", avatar: "SP", branch: "Hyderabad Hub", commission: 95000, target: 4000000, achieved: 3600000, attendance: "Checked Out", gps: { lat: 17.3850, lng: 78.4867, time: "05:45 PM" } }
  ],
  leads: [
    {
      id: "LD1001",
      name: "Amit Sharma",
      phone: "+91 98765 43210",
      whatsapp: "+91 98765 43210",
      email: "amit.sharma@gmail.com",
      preferredLocation: "OMR, Chennai",
      budget: 8500000, // 85 Lakhs
      propertyType: "3 BHK Apartment",
      requirement: "Needs a high-floor 3 BHK apartment with RERA approval, covered parking, and modular kitchen close to tech parks.",
      timeline: "Within 30 Days",
      source: "Meta Ads",
      assignedEmployee: "EMP01",
      status: "Before Site Visit",
      priority: "High",
      lastActivity: "2026-07-02 11:30 AM",
      upcomingFollowUp: "2026-07-03 04:00 PM",
      notes: "Client is extremely interested in the OMR Residency project. Wants a site visit tomorrow afternoon.",
      aiMetrics: {
        buyingProbability: 88,
        interestLevel: "Hot",
        responseSpeed: "Fast",
        budgetMatch: 95,
        locationMatch: 90,
        engagementScore: 92
      },
      timelineHistory: [
        { date: "2026-07-02 11:30 AM", actor: "Rajesh Kumar", type: "call", title: "Follow-up Call Completed", desc: "Discussed pricing sheet for 3BHK flat. Client requested site visit scheduling." },
        { date: "2026-07-01 02:15 PM", actor: "System AI", type: "whatsapp", title: "Automated Welcome Message Sent", desc: "Sent introductory greeting and link to active properties catalog." },
        { date: "2026-07-01 02:14 PM", actor: "System", type: "system", title: "Lead Ingested", desc: "Captured from Facebook Ad campaign 'Luxury Living in Chennai OMR'." }
      ]
    },
    {
      id: "LD1002",
      name: "Dr. K. Raghavan",
      phone: "+91 91234 56789",
      whatsapp: "+91 91234 56789",
      email: "kraghavan@apollo.org",
      preferredLocation: "ECR, Chennai",
      budget: 25000000, // 2.5 Crore
      propertyType: "Villa",
      requirement: "Sea-facing luxury villa with private pool, DTCP approval, RERA certified.",
      timeline: "Immediate",
      source: "Google Search",
      assignedEmployee: "EMP01",
      status: "Negotiation",
      priority: "High",
      lastActivity: "2026-07-02 02:00 PM",
      upcomingFollowUp: "2026-07-02 06:00 PM",
      notes: "Negotiating commission terms and RERA registration paperwork. Demands sea-facing terrace.",
      aiMetrics: {
        buyingProbability: 92,
        interestLevel: "Hot",
        responseSpeed: "Instant",
        budgetMatch: 100,
        locationMatch: 95,
        engagementScore: 96
      },
      timelineHistory: [
        { date: "2026-07-02 02:00 PM", actor: "Rajesh Kumar", type: "meeting", title: "Price Negotiation Session", desc: "Met at corporate office. Offered 5% discount on early booking structure." },
        { date: "2026-06-30 10:00 AM", actor: "Rajesh Kumar", type: "site-visit", title: "Site Visit Conducted", desc: "Conducted site visit at Ocean Mist Villas ECR. Client was happy with quality." }
      ]
    },
    {
      id: "LD1003",
      name: "Meera Nair",
      phone: "+91 99443 32211",
      whatsapp: "+91 99443 32211",
      email: "meera.nair@yahoo.com",
      preferredLocation: "Tambaram, Chennai",
      budget: 4500000, // 45 Lakhs
      propertyType: "Plot",
      requirement: "DTCP approved layout with CMDA clearance, gated plot under 45 Lakhs.",
      timeline: "3 Months",
      source: "Referral",
      assignedEmployee: "EMP04",
      status: "Warm Lead",
      priority: "Medium",
      lastActivity: "2026-07-01 04:30 PM",
      upcomingFollowUp: "2026-07-04 11:00 AM",
      notes: "Wants to verify RERA certification and access road width. Scheduled callback on Saturday.",
      aiMetrics: {
        buyingProbability: 65,
        interestLevel: "Warm",
        responseSpeed: "Medium",
        budgetMatch: 85,
        locationMatch: 75,
        engagementScore: 70
      },
      timelineHistory: [
        { date: "2026-07-01 04:30 PM", actor: "Ananya Rao", type: "call", title: "Exploratory Call Done", desc: "Discussed Tambaram layout availability. Customer asked for brochure via WhatsApp." }
      ]
    },
    {
      id: "LD1004",
      name: "Sanjay Dutta",
      phone: "+91 98840 12345",
      whatsapp: "+91 98840 12345",
      email: "sdutta@wipro.com",
      preferredLocation: "Whitefield, Bangalore",
      budget: 9500000,
      propertyType: "2 BHK Apartment",
      requirement: "Ready to move in 2BHK flat near IT corridors. Under construction only if RERA is clear.",
      timeline: "60 Days",
      source: "Website Chatbot",
      assignedEmployee: "EMP03",
      status: "New",
      priority: "Low",
      lastActivity: "2026-07-02 09:30 AM",
      upcomingFollowUp: "2026-07-03 10:00 AM",
      notes: "Lead registered via AI Chatbot. Sent system greeting.",
      aiMetrics: {
        buyingProbability: 45,
        interestLevel: "Cold",
        responseSpeed: "Fast",
        budgetMatch: 80,
        locationMatch: 90,
        engagementScore: 50
      },
      timelineHistory: [
        { date: "2026-07-02 09:30 AM", actor: "System AI", type: "whatsapp", title: "AI Welcoming Dialogue", desc: "Automated qualification. Lead requirements captured and matched." }
      ]
    }
  ],
  properties: [
    {
      id: "PRP2001",
      name: "Ocean Mist Premium Villas",
      owner: "Green Horizon Developers",
      vendorId: "VND301",
      type: "Villa",
      purpose: "Sale",
      location: "ECR, Chennai",
      lat: 12.8258,
      lng: 80.2443,
      price: 24500000, // 2.45 Cr
      area: "3200 sqft",
      facing: "East Facing",
      negotiable: "Yes",
      approvals: { dtcp: true, cmda: true, rera: true, patta: true, ec: true },
      amenities: ["Private Pool", "Seaview Deck", "Home Automation", "Gated Security", "Solar Backup"],
      landmarks: { schools: "Gateway International School (1.5 km)", hospitals: "Chettinad Health City (4 km)", transit: "ECR Bus Stop (200 m)" },
      description: "Ultra-luxury 4 BHK sea-facing villas off East Coast Road. Equipped with private elevator, modular automation, Italian marble flooring, and expansive open decks overlooking the Bay of Bengal.",
      status: "Available",
      media: {
        images: [
          "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
        ],
        videos: ["https://www.w3schools.com/html/mov_bbb.mp4"],
        virtualTour: "https://virtualtours.com/oceanmist",
        brochure: "OceanMist_ECR_Brochure.pdf",
        floorPlan: "OceanMist_FloorPlan_4BHK.pdf"
      }
    },
    {
      id: "PRP2002",
      name: "Sandalwood Gated Plots",
      owner: "Aaradhya Estates",
      vendorId: null, // Direct Inventory
      type: "Plot",
      purpose: "Sale",
      location: "Tambaram, Chennai",
      lat: 12.9229,
      lng: 80.1275,
      price: 4200000, // 42 Lakhs
      area: "1800 sqft",
      facing: "North Facing",
      negotiable: "No",
      approvals: { dtcp: true, cmda: true, rera: true, patta: true, ec: false }, // Missing EC!
      amenities: ["Blacktop Roads", "LED Streetlights", "Water Connection", "Park Area", "Overhead Tank"],
      landmarks: { schools: "Zion Matriculation School (2 km)", hospitals: "Hindu Mission Hospital (3.2 km)", transit: "Tambaram Junction (4.5 km)" },
      description: "Prime ready-to-construct plots in a fully loaded gated community. Located in a high appreciation zone of West Tambaram near upcoming bypass corridors.",
      status: "Available",
      media: {
        images: [
          "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80"
        ],
        videos: [],
        virtualTour: "",
        brochure: "Sandalwood_Tambaram_Brochure.pdf",
        floorPlan: "Sandalwood_LayoutPlot.pdf"
      }
    },
    {
      id: "PRP2003",
      name: "OMR Residency Palms",
      owner: "Olympia Structures",
      vendorId: "VND302",
      type: "3 BHK Apartment",
      purpose: "Sale",
      location: "OMR, Chennai",
      lat: 12.9082,
      lng: 80.2289,
      price: 8800000, // 88 Lakhs
      area: "1450 sqft",
      facing: "South Facing",
      negotiable: "Yes",
      approvals: { dtcp: false, cmda: true, rera: true, patta: true, ec: true },
      amenities: ["Clubhouse Gym", "Infinity Pool", "Piped Gas", "Childrens Play Area", "Borewell Water"],
      landmarks: { schools: "Hindustan International School (1 km)", hospitals: "Global Health City (2.5 km)", transit: "Sholinganallur Metro (1.2 km)" },
      description: "Modern, spacious 3 BHK apartment in the heart of OMR. Right next to major IT hubs, built with green building standards and earthquake-resistant structure.",
      status: "Reserved",
      media: {
        images: [
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1580041065738-e72023775cdc?auto=format&fit=crop&w=600&q=80"
        ],
        videos: [],
        virtualTour: "https://virtualtours.com/omrpalms",
        brochure: "OMR_Residency_Palms.pdf",
        floorPlan: "OMR_Palms_FloorPlan.pdf"
      }
    },
    {
      id: "PRP2004",
      name: "Tidel Towers Office Space",
      owner: "Tidel Property Corp",
      vendorId: null,
      type: "Commercial",
      purpose: "Rent",
      location: "OMR, Chennai",
      lat: 12.9894,
      lng: 80.2479,
      price: 150000, // 1.5 Lakh/month
      area: "4500 sqft",
      facing: "North-East Facing",
      negotiable: "Yes",
      approvals: { dtcp: true, cmda: true, rera: true, patta: true, ec: true },
      amenities: ["Central AC", "High Speed Lifts", "Power Backup", "Fibre Internet", "Cafeteria Panel"],
      landmarks: { schools: "NIFT (500 m)", hospitals: "Fortis Malar (3 km)", transit: "Taramani MRTS (200 m)" },
      description: "Plug-and-play modern corporate office space ready for immediate lease. Furnished with 50 workstations, 2 conference rooms, 3 cabins, and pantry facility.",
      status: "Available",
      media: {
        images: [
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80"
        ],
        videos: [],
        virtualTour: "",
        brochure: "Tidel_Office_Brochure.pdf",
        floorPlan: "Tidel_Office_Layout.pdf"
      }
    }
  ],
  vendors: [
    {
      id: "VND301",
      name: "Rajesh Malhotra",
      company: "Malhotra Realty & Co.",
      phone: "+91 99112 23344",
      email: "rajesh@malhotrarealty.com",
      areasCovered: "ECR, Adyar, Besant Nagar",
      propertyTypes: ["Villa", "Luxury Apartment"],
      commissionRate: 2, // 2%
      verified: true,
      rating: 4.8,
      inventoryCount: 14,
      activeRequests: 2,
      documents: ["GSTIN.pdf", "RERA_License.pdf"]
    },
    {
      id: "VND302",
      name: "Meenakshi Sundaram",
      company: "Kovai Land Bank",
      phone: "+91 98401 98401",
      email: "contact@kovailandbank.com",
      areasCovered: "Tambaram, OMR, Perungudi",
      propertyTypes: ["Plot", "3 BHK Apartment", "Commercial"],
      commissionRate: 3, // 3%
      verified: true,
      rating: 4.5,
      inventoryCount: 8,
      activeRequests: 1,
      documents: ["Aadhaar_Card.pdf", "Business_Reg.pdf"]
    },
    {
      id: "VND303",
      name: "Stephen D'Souza",
      company: "Coastal Prime Homes",
      phone: "+91 97000 12345",
      email: "stephen@coastalprime.in",
      areasCovered: "ECR, Mahabalipuram",
      propertyTypes: ["Villa", "Plot"],
      commissionRate: 2.5,
      verified: false,
      rating: 3.9,
      inventoryCount: 3,
      activeRequests: 0,
      documents: []
    }
  ],
  vendorBroadcasts: [
    {
      id: "BRD5001",
      leadId: "LD1003",
      timestamp: "2026-07-02 10:15 AM",
      details: { preferredLocation: "Tambaram, Chennai", budget: 4500000, propertyType: "Plot" },
      recipientsCount: 2,
      responses: [
        { vendorId: "VND302", status: "Available", propertyName: "Tambaram Royal Enclave Plot B4", price: 4100000, commissionOffer: "3%", media: "RoyalEnclave_B4.jpg", notes: "DTCP approved, ready for immediate registration." }
      ]
    }
  ],
  appointments: [
    {
      id: "APT4001",
      customerName: "Amit Sharma",
      leadId: "LD1001",
      type: "Site Visit",
      dateTime: "2026-07-03T15:30",
      location: "OMR Residency Palms, Sholinganallur",
      executiveId: "EMP01",
      status: "Scheduled",
      route: ["Office (Adyar)", "OMR Residency Palms", "Branch Office (OMR)"]
    },
    {
      id: "APT4002",
      customerName: "Dr. K. Raghavan",
      leadId: "LD1002",
      type: "Office Meeting",
      dateTime: "2026-07-02T18:00",
      location: "HQ Boardroom, Adyar",
      executiveId: "EMP01",
      status: "Scheduled",
      route: ["Gateway Hotel", "Corporate Office Adyar"]
    },
    {
      id: "APT4003",
      customerName: "Meera Nair",
      leadId: "LD1003",
      type: "Site Visit",
      dateTime: "2026-07-04T11:00",
      location: "Tambaram Royal Enclave Plot B4",
      executiveId: "EMP01",
      status: "Scheduled",
      route: ["Office (Adyar)", "Tambaram Royal Enclave Plot B4", "Tambaram Railway Stn"]
    },
    {
      id: "APT4004",
      customerName: "Sanjay Dutta",
      leadId: "LD1004",
      type: "Site Visit",
      dateTime: "2026-07-05T14:00",
      location: "Whitefield Gated Layout Villa A-9",
      executiveId: "EMP02",
      status: "Scheduled",
      route: ["Corporate Office Adyar", "Whitefield Gated Layout Villa A-9", "Adyar Depot"]
    },
    {
      id: "APT4005",
      customerName: "Sarah Khan",
      leadId: "LD1005",
      type: "Office Meeting",
      dateTime: "2026-07-10T16:00",
      location: "HQ Boardroom, Adyar",
      executiveId: "EMP01",
      status: "Scheduled",
      route: ["Velachery Road", "Corporate Office Adyar"]
    },
    {
      id: "APT4006",
      customerName: "Vikram Malhotra",
      leadId: "LD1006",
      type: "Site Visit",
      dateTime: "2026-07-15T10:00",
      location: "OMR Residency Palms, Sholinganallur",
      executiveId: "EMP02",
      status: "Scheduled",
      route: ["HQ Office Adyar", "OMR Residency Palms", "Sholinganallur Junction"]
    },
    {
      id: "APT4007",
      customerName: "Rajesh Kumar",
      leadId: "LD1007",
      type: "Site Visit",
      dateTime: "2026-07-20T12:30",
      location: "Tambaram Royal Enclave Plot B4",
      executiveId: "EMP01",
      status: "Scheduled",
      route: ["Office (Adyar)", "Tambaram Royal Enclave Plot B4"]
    },
    {
      id: "APT4008",
      customerName: "Priya Sen",
      leadId: "LD1008",
      type: "Virtual Consultation",
      dateTime: "2026-07-25T11:00",
      location: "Google Meet Room 3",
      executiveId: "EMP01",
      status: "Scheduled",
      route: ["Online Platform", "Google Meet Room 3"]
    },
    {
      id: "APT4009",
      customerName: "Suresh G",
      leadId: "LD1009",
      type: "Site Visit",
      dateTime: "2026-07-28T15:00",
      location: "ECR Green Meadows Gated Villa A-9",
      executiveId: "EMP02",
      status: "Scheduled",
      route: ["Office (Adyar)", "ECR Green Meadows Gated Villa A-9", "Akkarai beach"]
    }
  ],
  projects: [
    {
      id: "PRJ001",
      name: "Park Avenue Infrastructure Phase 1",
      progress: 68,
      milestones: [
        { name: "Land Acquisition", status: "Completed" },
        { name: "RERA & CMDA Approvals", status: "Completed" },
        { name: "Foundation Laying", status: "Completed" },
        { name: "Brickwork & Partitioning", status: "In Progress" },
        { name: "Interiors & Handover", status: "Pending" }
      ],
      tasks: [
        { id: "TSK01", title: "Secure missing EC clearance", status: "todo", priority: "High", assignee: "Priya Sharma" },
        { id: "TSK02", title: "Complete brickwork for Block A", status: "progress", priority: "High", assignee: "Vikram Malhotra" },
        { id: "TSK03", title: "Draft brochure content", status: "done", priority: "Medium", assignee: "Ananya Rao" }
      ]
    }
  ],
  finance: {
    revenue: 4850000,
    expenses: 1240000,
    commissionsPayable: 420000,
    commissionsReceived: 980000,
    transactions: [
      { id: "TX001", type: "Revenue", category: "Booking Amount", amount: 500000, party: "Dr. K. Raghavan", date: "2026-07-02", status: "Cleared" },
      { id: "TX002", type: "Revenue", category: "Commission", amount: 245000, party: "Malhotra Realty & Co.", date: "2026-07-01", status: "Cleared" },
      { id: "TX003", type: "Expense", category: "Vendor Payout", amount: 80000, party: "Rajesh Malhotra", date: "2026-06-29", status: "Cleared" },
      { id: "TX004", type: "Expense", category: "Salary", amount: 350000, party: "Branch Staff Chennai", date: "2026-07-01", status: "Cleared" }
    ]
  },
  documents: [
    { id: "DOC01", name: "RERA Registration Certificate.pdf", category: "Legal", relatedId: "PRP2001", status: "Verified", uploadedAt: "2026-06-20", signature: "E-Signed" },
    { id: "DOC02", name: "Tambaram Plot Patta Draft.pdf", category: "Property", relatedId: "PRP2002", status: "Pending Verification", uploadedAt: "2026-06-28", signature: "Unsigned" },
    { id: "DOC03", name: "Customer KYC Aadhaar - Amit Sharma.pdf", category: "Customer", relatedId: "LD1001", status: "Verified", uploadedAt: "2026-07-01", signature: "E-Signed" }
  ],
  notifications: [
    { id: "NTF01", type: "WhatsApp", message: "Hello Amit Sharma, our senior consultant will contact you shortly regarding 3 BHK Apartment OMR.", timestamp: "2026-07-01 02:15 PM" },
    { id: "NTF02", type: "System", message: "New inquiry registered: Amit Sharma (+91 98765 43210). Assigned to Rajesh Kumar.", timestamp: "2026-07-01 02:14 PM" },
    { id: "NTF03", type: "Email", message: "Email campaign 'Premium Villas Pitch' delivered to Dr. K. Raghavan. Open Rate: 100%.", timestamp: "2026-07-02 09:10 AM" }
  ],
  auditLogs: [
    { id: "LOG001", timestamp: "2026-07-02 02:14 PM", actor: "System", action: "Automatic Lead Assignment", details: "Lead [Amit Sharma] automatically assigned to [Rajesh Kumar] via round-robin rule." },
    { id: "LOG002", timestamp: "2026-07-02 04:30 PM", actor: "Rajesh Kumar", action: "WhatsApp Message Sent", details: "Shared Property Brochure PRP2001 with Dr. K. Raghavan." }
  ]
};

// State Accessors
class ReOsStore {
  constructor() {
    this.state = this.loadState();
  }

  loadState() {
    try {
      const stored = localStorage.getItem(RE_OS_STATE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const merged = { ...DEFAULT_SEED_DATA, ...parsed };
        
        // Migrate "Site Visit" to "Before Site Visit" for CRM alignment
        if (merged.leads && Array.isArray(merged.leads)) {
          merged.leads.forEach(l => {
            if (l.status === "Site Visit") {
              l.status = "Before Site Visit";
            }
          });
        }
        return merged;
      }
    } catch (e) {
      console.error("Failed to load local storage state, using defaults.", e);
    }
    
    // Seed and return default data
    localStorage.setItem(RE_OS_STATE_KEY, JSON.stringify(DEFAULT_SEED_DATA));
    return JSON.parse(JSON.stringify(DEFAULT_SEED_DATA));
  }

  saveState() {
    try {
      localStorage.setItem(RE_OS_STATE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.error("Failed to save state to localStorage.", e);
    }
  }

  getState(key) {
    return this.state[key];
  }

  setState(key, value) {
    this.state[key] = value;
    this.saveState();
    // Dispatch custom event for reactive UI re-renders if needed
    window.dispatchEvent(new CustomEvent("re-os-state-updated", { detail: { key, value } }));
  }

  addAuditLog(actor, action, details) {
    const logs = this.getState("auditLogs") || [];
    const newLog = {
      id: "LOG" + Date.now(),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: actor || this.state.activeUser.name,
      action,
      details
    };
    logs.unshift(newLog); // Prepend so newest is first
    this.setState("auditLogs", logs);
  }

  addNotification(type, message) {
    const list = this.getState("notifications") || [];
    const ntf = {
      id: "NTF" + Date.now(),
      type,
      message,
      timestamp: new Date().toLocaleTimeString() + " " + new Date().toLocaleDateString()
    };
    list.unshift(ntf);
    this.setState("notifications", list);
  }

  // AI Matching and Scoring functions
  calculateLeadScore(leadId) {
    const leads = this.getState("leads");
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return null;

    const properties = this.getState("properties");
    
    // Simple matching algorithms
    let locationMatchCount = 0;
    let budgetMatches = 0;
    let totalProps = properties.length;
    
    properties.forEach(p => {
      // Location match
      if (lead.preferredLocation && p.location && p.location.toLowerCase().includes(lead.preferredLocation.split(',')[0].trim().toLowerCase())) {
        locationMatchCount++;
      }
      // Budget match - lead budget is within 25% of property price
      if (lead.budget && p.price) {
        if (p.price <= lead.budget && p.price >= lead.budget * 0.75) {
          budgetMatches++;
        }
      }
    });

    const locationPct = totalProps > 0 ? Math.round((locationMatchCount / totalProps) * 100) : 50;
    const budgetPct = totalProps > 0 ? Math.round((budgetMatches / totalProps) * 100) : 50;
    
    // Recalculate dynamic AI metrics
    const budgetScore = budgetPct > 50 ? 95 : 70;
    const locationScore = locationPct > 0 ? 90 : 60;
    const responseSpeed = lead.status === "New" ? "Fast" : (lead.status === "Sold" || lead.status === "Lost" ? "Slow" : "Instant");
    const buyingProbability = Math.round((budgetScore + locationScore + (lead.priority === "High" ? 95 : 70)) / 3);
    const interestLevel = buyingProbability > 80 ? "Hot" : (buyingProbability > 55 ? "Warm" : "Cold");
    
    const updatedMetrics = {
      buyingProbability,
      interestLevel,
      responseSpeed,
      budgetMatch: budgetScore,
      locationMatch: locationScore,
      engagementScore: lead.priority === "High" ? 94 : 75
    };

    // Update in state
    lead.aiMetrics = updatedMetrics;
    this.setState("leads", leads);
    return updatedMetrics;
  }
}

// Instantiate global database store
const store = new ReOsStore();
window.store = store; // Expose globally for app modules
console.log("RE-OS State initialized and seeded.");
