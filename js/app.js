// js/app.js - Main Operating System Logic

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initial State Sync
  let db = window.store;
  if (!db) {
    console.error("Database store not loaded.");
    return;
  }
  
  // Apply current theme
  const currentTheme = db.getState("theme") || "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);
  
  // Portals Router, Search & Listeners
  initRouter();
  initGlobalSearch();
  initVoiceSearch();
  initThemeToggle();
  initPortalSwitcher();
  initNotifications();
  
  // Render default view (Dashboard)
  navigateTo("dashboard");
});

// Router Initializer
function initRouter() {
  window.addEventListener("popstate", (e) => {
    if (e.state && e.state.module) {
      navigateTo(e.state.module);
    }
  });
}

// Navigation Controller
function navigateTo(moduleName) {
  const workspace = document.getElementById("workspace-view");
  if (!workspace) return;
  
  // Reset any custom view classes (like properties inventory watermark)
  workspace.className = "view-content";
  
  // Update Sidebar active state
  document.querySelectorAll(".menu-item").forEach(item => {
    item.classList.remove("active");
    if (item.getAttribute("data-module") === moduleName) {
      item.classList.add("active");
    }
  });

  // Log action
  const db = window.store;
  db.addAuditLog(db.getState("activeUser").name, "Module Navigation", `Navigated to module: [${moduleName}]`);
  
  // Render specific modules
  switch (moduleName) {
    case "dashboard":
      renderDashboard(workspace);
      break;
    case "crm":
      renderCRM(workspace);
      break;
    case "properties":
      renderProperties(workspace);
      break;
    case "vendors":
      renderVendors(workspace);
      break;
    case "appointments":
      renderAppointments(workspace);
      break;
    case "hr":
      renderHR(workspace);
      break;
    case "projects":
      renderProjects(workspace);
      break;
    case "finance":
      renderFinance(workspace);
      break;
    case "documents":
      renderDocuments(workspace);
      break;
    case "ai":
      renderAIIntelligence(workspace);
      break;
    case "whatsapp":
      renderWhatsApp(workspace);
      break;
    case "email":
      renderEmail(workspace);
      break;
    case "marketing":
      renderMarketingAI(workspace);
      break;
    case "analytics":
      renderAnalytics(workspace);
      break;
    case "settings":
      renderSettings(workspace);
      break;
    default:
      workspace.innerHTML = `<h3>Module ${moduleName} is currently under construction.</h3>`;
  }
}

// 1. DASHBOARD VIEW RENDERER
function renderDashboard(container) {
  const db = window.store;
  const leads = db.getState("leads") || [];
  const props = db.getState("properties") || [];
  const finance = db.getState("finance") || {};
  const activeBranch = db.getState("activeBranch");
  
  // Filter data by active branch (mock logic)
  const branchLeads = leads; // Chennai HQ has all in seed
  const branchProps = props;
  
  const highPriority = branchLeads.filter(l => l.priority === "High").length;
  const newLeads = branchLeads.filter(l => l.status === "New").length;
  const activeDeals = branchLeads.filter(l => ["Negotiation", "Site Visit", "Booking"].includes(l.status)).length;
  const closedDeals = branchLeads.filter(l => l.status === "Sold").length;
  const availableProps = branchProps.filter(p => p.status === "Available").length;
  
  container.innerHTML = `
    <div class="view-content">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">Real Estate Command Center</h1>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Overview for <strong>${activeBranch}</strong> | Powered by RealEstateOS AI</p>
        </div>
        <div class="badge badge-info" style="font-size: 0.8rem; padding: 6px 12px; border-radius: 12px;">AI Status: Online</div>
      </div>

      <!-- Quick Stats -->
      <div class="stats-grid">
        <div class="glass-panel stat-card" style="padding: 20px;">
          <div class="stat-header">
            <span>HIGH PRIORITY LEADS</span>
            <span class="badge badge-danger">Urgent</span>
          </div>
          <div class="stat-value">${highPriority}</div>
          <div class="stat-footer stat-trend-up">
            <span>↑ 12% vs last week</span>
          </div>
        </div>

        <div class="glass-panel stat-card" style="padding: 20px;">
          <div class="stat-header">
            <span>ACTIVE DEALS</span>
            <span class="badge badge-warning">Pipeline</span>
          </div>
          <div class="stat-value">${activeDeals}</div>
          <div class="stat-footer">
            <span>${newLeads} new arrivals today</span>
          </div>
        </div>

        <div class="glass-panel stat-card" style="padding: 20px;">
          <div class="stat-header">
            <span>AVAILABLE PROPERTIES</span>
            <span class="badge badge-success">Inventory</span>
          </div>
          <div class="stat-value">${availableProps}</div>
          <div class="stat-footer">
            <span>${branchProps.filter(p => p.status === "Reserved").length} reserved listings</span>
          </div>
        </div>

        <div class="glass-panel stat-card" style="padding: 20px;">
          <div class="stat-header">
            <span>REVENUE GENERATED</span>
            <span class="badge badge-info">Finance</span>
          </div>
          <div class="stat-value">₹ ${(finance.revenue / 100000).toFixed(1)}L</div>
          <div class="stat-footer stat-trend-up">
            <span>↑ 8.5% YoY growth</span>
          </div>
        </div>
      </div>

      <!-- AI Insights Banner -->
      <div class="glass-panel glass-panel-glow" style="padding: 20px; display: flex; align-items: center; gap: 15px; border-left: 4px solid var(--accent-secondary); background: linear-gradient(90deg, rgba(139, 92, 246, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%);">
        <div class="floating-icon" style="font-size: 1.8rem;">✨</div>
        <div style="flex: 1;">
          <h4 style="font-family: var(--font-display); font-weight: 600; margin-bottom: 4px; color: var(--accent-secondary);">AI Business Intelligence</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.4;">
            Villa inquiries in **ECR** have surged by **24%** this week. Recommended action: Auto-ping vendors for premium listings in the 2Cr to 3Cr range. 
            Lead **Amit Sharma**'s buying probability jumped to **88%** after opening the property PDF brochure.
          </p>
        </div>
        <button class="glass-btn glass-btn-secondary" onclick="navigateTo('ai')" style="padding: 8px 16px; font-size: 0.8rem;">Playground</button>
      </div>

      <!-- Charts Grid -->
      <div class="charts-grid">
        <div class="glass-panel chart-container" style="padding: 20px;">
          <div class="chart-header">
            <h3 style="font-family: var(--font-display); font-weight: 600; font-size: 1.1rem;">Monthly Sales & Pipeline (2026)</h3>
            <span style="font-size: 0.75rem; color: var(--text-muted);">Values in Lakhs (₹)</span>
          </div>
          <div class="chart-canvas-simulated">
            <!-- Simulated CSS/SVG bars -->
            <div class="chart-bar-col">
              <div class="chart-bar-fill" data-val="₹15L" style="height: 35%;"></div>
              <span class="chart-bar-label">Jan</span>
            </div>
            <div class="chart-bar-col">
              <div class="chart-bar-fill" data-val="₹28L" style="height: 50%;"></div>
              <span class="chart-bar-label">Feb</span>
            </div>
            <div class="chart-bar-col">
              <div class="chart-bar-fill" data-val="₹42L" style="height: 75%;"></div>
              <span class="chart-bar-label">Mar</span>
            </div>
            <div class="chart-bar-col">
              <div class="chart-bar-fill" data-val="₹31L" style="height: 60%;"></div>
              <span class="chart-bar-label">Apr</span>
            </div>
            <div class="chart-bar-col">
              <div class="chart-bar-fill" data-val="₹56L" style="height: 90%;"></div>
              <span class="chart-bar-label">May</span>
            </div>
            <div class="chart-bar-col">
              <div class="chart-bar-fill" data-val="₹48L" style="height: 80%;"></div>
              <span class="chart-bar-label">Jun</span>
            </div>
          </div>
        </div>

        <div class="glass-panel chart-container" style="padding: 20px;">
          <div class="chart-header">
            <h3 style="font-family: var(--font-display); font-weight: 600; font-size: 1.1rem;">Lead Sources</h3>
          </div>
          <div style="display: flex; flex-direction: column; justify-content: center; gap: 15px; flex: 1;">
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px;">
                <span>Meta Ads</span>
                <span>45%</span>
              </div>
              <div style="height:8px; border-radius:4px; background:rgba(255,255,255,0.05); overflow:hidden;">
                <div style="width:45%; height:100%; background:var(--accent-primary);"></div>
              </div>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px;">
                <span>Google Search</span>
                <span>30%</span>
              </div>
              <div style="height:8px; border-radius:4px; background:rgba(255,255,255,0.05); overflow:hidden;">
                <div style="width:30%; height:100%; background:var(--accent-secondary);"></div>
              </div>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px;">
                <span>Referrals</span>
                <span>15%</span>
              </div>
              <div style="height:8px; border-radius:4px; background:rgba(255,255,255,0.05); overflow:hidden;">
                <div style="width:15%; height:100%; background:var(--color-success);"></div>
              </div>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px;">
                <span>Direct Site Visits</span>
                <span>10%</span>
              </div>
              <div style="height:8px; border-radius:4px; background:rgba(255,255,255,0.05); overflow:hidden;">
                <div style="width:10%; height:100%; background:var(--color-info);"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Dashboard Sections Bottom -->
      <div class="dashboard-sections">
        <!-- Site Visits and Meetings -->
        <div class="glass-panel" style="padding: 20px;">
          <h3 style="font-family: var(--font-display); font-weight: 600; font-size: 1.1rem; margin-bottom: 15px;">Upcoming Site Visits & Meetings</h3>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            ${(db.getState("appointments") || []).map(apt => `
              <div class="glass-card" style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <h4 style="font-size: 0.9rem; font-weight: 600;">${apt.customerName}</h4>
                  <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">${apt.type} - ${apt.location}</p>
                </div>
                <div style="text-align: right;">
                  <span class="badge ${apt.type === 'Site Visit' ? 'badge-success' : 'badge-info'}" style="font-size: 0.7rem;">${apt.type}</span>
                  <p style="font-size: 0.7rem; color: var(--text-muted); margin-top: 4px;">${new Date(apt.dateTime).toLocaleDateString()} ${new Date(apt.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Top Performing Employees -->
        <div class="glass-panel" style="padding: 20px;">
          <h3 style="font-family: var(--font-display); font-weight: 600; font-size: 1.1rem; margin-bottom: 15px;">Sales Leaderboard</h3>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            ${(db.getState("employees") || []).sort((a,b) => b.commission - a.commission).slice(0,3).map((emp, index) => {
              const pct = Math.round((emp.achieved / emp.target) * 100);
              return `
                <div style="display: flex; align-items: center; gap: 12px;">
                  <div style="font-size: 1.1rem; font-weight: bold; width: 20px; color: ${index === 0 ? 'var(--color-warning)' : 'var(--text-muted)'}">${index+1}</div>
                  <div class="user-avatar" style="width:36px; height:36px; font-size: 0.8rem; background: ${index === 0 ? 'var(--accent-secondary)' : 'var(--accent-primary)'}">${emp.avatar}</div>
                  <div style="flex: 1;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 2px;">
                      <span>${emp.name}</span>
                      <span>₹ ${(emp.achieved / 100000).toFixed(1)}L (${pct}%)</span>
                    </div>
                    <div style="height: 4px; border-radius: 2px; background: rgba(255,255,255,0.05); overflow: hidden;">
                      <div style="width: ${Math.min(pct, 100)}%; height: 100%; background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));"></div>
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

// Helper to get property type visual thumbnail for CRM Lead Cards
function getPropertyTypeThumbnail(type) {
  const lower = (type || "").toLowerCase();
  if (lower.includes("villa")) return "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=400";
  if (lower.includes("plot")) return "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=400";
  if (lower.includes("apartment")) return "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=400";
  return "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400";
}

// 2. CRM MODULE VIEW RENDERER
function renderCRM(container) {
  const db = window.store;
  const leads = db.getState("leads") || [];
  
  // Categorize leads for CRM Overview Metrics
  const activeLeads = leads.filter(l => l.status !== "Sold" && l.status !== "Lost");
  const newLeadsCount = activeLeads.filter(l => l.status === "New").length;
  
  // Followups
  const todayStr = new Date().toISOString().substring(0, 10);
  const todayFollowups = activeLeads.filter(l => l.upcomingFollowUp && l.upcomingFollowUp.startsWith(todayStr));
  const missedFollowups = activeLeads.filter(l => {
    if (!l.upcomingFollowUp) return false;
    const fDate = new Date(l.upcomingFollowUp);
    return fDate < new Date() && !l.upcomingFollowUp.startsWith(todayStr);
  });
  const totalFollowupsCount = todayFollowups.length + missedFollowups.length;
  
  // High Interest Leads (Blinking Alerts)
  const highInterestLeads = activeLeads.filter(l => l.aiMetrics && l.aiMetrics.buyingProbability >= 80);

  // Render CRM layout
  container.innerHTML = `
    <div class="view-content" style="height: 100%; display: flex; flex-direction: column; gap: 20px;">
      <div class="crm-header-controls" style="margin-bottom:0;">
        <div>
          <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">CRM Real Estate Pipeline</h1>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Lead pipeline with automated scoring and vendor integration.</p>
        </div>
        
        <button class="glass-btn glass-btn-accent" onclick="showLeadFormModal()"><span style="font-weight:bold;">+</span> Add Lead</button>
      </div>

      <!-- Ingest Channels Grid -->
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:16px;">
        <div class="glass-panel" style="padding:15px; cursor:pointer; border: 1px solid var(--accent-primary); border-radius:12px; display:flex; gap:12px; align-items:center; transition: all 0.2s;" onclick="simulateIncomingLead('call')" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
          <div style="font-size:1.8rem; background:rgba(0,180,216,0.1); width:45px; height:45px; border-radius:10px; display:flex; align-items:center; justify-content:center;">📞</div>
          <div>
            <strong style="font-size:0.85rem; color:var(--text-main); display:block; margin-bottom:2px;">Mobile Contact Channel</strong>
            <span style="font-size:0.7rem; color:var(--text-muted);">Simulate inbound phone calls</span>
          </div>
        </div>
        <div class="glass-panel" style="padding:15px; cursor:pointer; border: 1px solid var(--accent-secondary); border-radius:12px; display:flex; gap:12px; align-items:center; transition: all 0.2s;" onclick="simulateIncomingLead('website')" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
          <div style="font-size:1.8rem; background:rgba(180,0,216,0.1); width:45px; height:45px; border-radius:10px; display:flex; align-items:center; justify-content:center;">🌐</div>
          <div>
            <strong style="font-size:0.85rem; color:var(--text-main); display:block; margin-bottom:2px;">Website Applied Leads</strong>
            <span style="font-size:0.7rem; color:var(--text-muted);">Simulate user contact submissions</span>
          </div>
        </div>
        <div class="glass-panel" style="padding:15px; cursor:pointer; border: 1px solid var(--color-success); border-radius:12px; display:flex; gap:12px; align-items:center; transition: all 0.2s;" onclick="simulateIncomingLead('ai')" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
          <div style="font-size:1.8rem; background:rgba(16,185,129,0.1); width:45px; height:45px; border-radius:10px; display:flex; align-items:center; justify-content:center;">🤖</div>
          <div>
            <strong style="font-size:0.85rem; color:var(--text-main); display:block; margin-bottom:2px;">AI Scraping Leads</strong>
            <span style="font-size:0.7rem; color:var(--text-muted);">Simulate social match extraction</span>
          </div>
        </div>
      </div>

      <!-- CRM Summary Dashboard: New, Followups, Total, High Interest (Blinking Alert) -->
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:16px;">
        <!-- New Leads -->
        <div class="glass-panel" style="padding:16px; border-left:3px solid var(--accent-primary);">
          <span style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">🆕 New Enquiry Leads</span>
          <div style="font-size:1.8rem; font-family:var(--font-display); font-weight:700; margin-top:4px;">${newLeadsCount}</div>
        </div>

        <!-- Follow-ups today & overdue -->
        <div class="glass-panel" style="padding:16px; border-left:3px solid var(--color-warning);">
          <span style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">📅 Active Follow-ups</span>
          <div style="font-size:1.8rem; font-family:var(--font-display); font-weight:700; margin-top:4px; color:var(--color-warning);">${totalFollowupsCount}</div>
        </div>

        <!-- Total Active Leads -->
        <div class="glass-panel" style="padding:16px; border-left:3px solid var(--color-info);">
          <span style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">👥 Total Pipeline Leads</span>
          <div style="font-size:1.8rem; font-family:var(--font-display); font-weight:700; margin-top:4px;">${activeLeads.length}</div>
        </div>

        <!-- High Interest Leads (Blinking alert backlight) -->
        <div class="glass-panel high-interest-glowing" style="padding:16px; background:rgba(239, 68, 68, 0.05); position:relative;">
          <span style="font-size:0.75rem; font-weight:700; color:#fca5a5; text-transform:uppercase;">🔥 High Interest (AI Score &ge; 80)</span>
          <div style="font-size:1.8rem; font-family:var(--font-display); font-weight:700; margin-top:4px; color:#ef4444; display:flex; justify-content:space-between; align-items:center;">
            <span>${highInterestLeads.length}</span>
            <span style="font-size:0.75rem; font-weight:bold; color:#fca5a5; animation: pulse 1s infinite;">⚡ ALERT</span>
          </div>
        </div>
      </div>

      <!-- Kanban Pipeline with 7 Stages -->
      <div class="kanban-board" style="padding-bottom:15px;">
        ${["New", "Warm Lead", "Before Site Visit", "After Site Visit", "Negotiation", "Booking", "Sold"].map(status => {
          const colLeads = leads.filter(l => l.status === status);
          return `
            <div class="kanban-col" data-status="${status}" style="flex: 0 0 290px;">
              <div class="kanban-col-header">
                <span>${status}</span>
                <span class="kanban-col-count" style="background:rgba(255,255,255,0.08);">${colLeads.length}</span>
              </div>
              <div class="kanban-cards" ondragover="allowLeadDrag(event)" ondrop="dropLeadCard(event, '${status}')" style="max-height: 420px;">
                ${colLeads.map(lead => {
                  const isHigh = lead.aiMetrics && lead.aiMetrics.buyingProbability >= 80;
                  return `
                    <div class="glass-panel glass-card lead-card ${isHigh ? 'high-interest-glowing' : ''}" draggable="true" ondragstart="dragLeadCard(event, '${lead.id}')" onclick="viewLeadDetails('${lead.id}')">
                      <div class="lead-card-header">
                        <span class="lead-priority-badge lead-priority-${lead.priority.toLowerCase()}">${lead.priority}</span>
                        <div class="lead-ai-score-pill">🤖 ${lead.aiMetrics.buyingProbability}%</div>
                      </div>
                      <div class="lead-name" style="font-size:0.9rem; font-weight:700; color:var(--text-main);">${lead.name}</div>
                      <div class="lead-details-preview" style="margin-top: 6px;">
                        <span>📍 ${lead.preferredLocation}</span>
                        <span>💰 ₹ ${(lead.budget/100000).toFixed(0)} Lakhs</span>
                        <span>🏷️ ${lead.propertyType}</span>
                      </div>
                    </div>
                  `;
                }).join("")}
                ${colLeads.length === 0 ? `<div style="font-size:0.75rem; color:var(--text-muted); font-style:italic; text-align:center; padding:15px 0;">No leads here</div>` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// Drag & Drop Handlers for CRM Leads
function dragLeadCard(ev, leadId) {
  ev.dataTransfer.setData("text/plain", leadId);
}
function allowLeadDrag(ev) {
  ev.preventDefault();
}
function dropLeadCard(ev, newStatus) {
  ev.preventDefault();
  const leadId = ev.dataTransfer.getData("text/plain");
  const db = window.store;
  const leads = db.getState("leads") || [];
  const lead = leads.find(l => l.id === leadId);
  
  if (lead && lead.status !== newStatus) {
    const oldStatus = lead.status;
    lead.status = newStatus;
    lead.lastActivity = new Date().toISOString().replace('T', ' ').substring(0, 16);
    
    // Add activity record
    lead.timelineHistory.unshift({
      date: lead.lastActivity,
      actor: db.getState("activeUser").name,
      type: "system",
      title: "Pipeline Status Updated",
      desc: `Pipeline column changed from [${oldStatus}] to [${newStatus}].`
    });
    
    db.setState("leads", leads);
    db.addAuditLog(null, "CRM Status Change", `Moved Lead [${lead.name}] from [${oldStatus}] to [${newStatus}]`);
    
    // Recompute score dynamically
    db.calculateLeadScore(lead.id);
    
    // Auto-WhatsApp triggers based on state changes!
    if (newStatus === "Booking") {
      sendBookingWhatsApp(lead);
    }
    
    // Re-render
    navigateTo("crm");
  }
}

// Auto Notification Trigger on Booking
function sendBookingWhatsApp(lead) {
  const db = window.store;
  db.addNotification("WhatsApp", `Booking confirmed message sent to customer ${lead.name}. Details: Invoice generated.`);
  db.addAuditLog("System AI", "Automation Trigger", `Sent automated booking confirmation to ${lead.name} via WhatsApp API.`);
}

// View Lead Details Overlay
function viewLeadDetails(leadId) {
  const db = window.store;
  const lead = db.getState("leads").find(l => l.id === leadId);
  if (!lead) return;
  
  const properties = db.getState("properties");
  // Find recommended properties matching location and budget
  const recommendations = properties.filter(p => {
    const locMatch = p.location.toLowerCase().includes(lead.preferredLocation.split(',')[0].trim().toLowerCase());
    const budgetMatch = p.price <= lead.budget * 1.2;
    return locMatch && budgetMatch;
  });

  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Lead Dossier: ${lead.name}</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <div class="modal-body">
      <!-- Top info cards -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
        <div class="glass-card">
          <h4 style="font-size:0.8rem; color:var(--text-muted); margin-bottom:8px;">Customer Information</h4>
          <p style="font-size:0.9rem; font-weight:600; margin-bottom:4px;">📞 Phone: ${lead.phone}</p>
          <p style="font-size:0.9rem; font-weight:600; margin-bottom:4px;">💬 WhatsApp: ${lead.whatsapp}</p>
          <p style="font-size:0.9rem; font-weight:600; margin-bottom:4px;">✉️ Email: ${lead.email}</p>
          <p style="font-size:0.9rem; font-weight:600; margin-bottom:4px;">💼 Assigned: ${db.getState("employees").find(e => e.id === lead.assignedEmployee)?.name}</p>
        </div>

        <div class="glass-card" style="border: 1px solid rgba(139, 92, 246, 0.3); background: rgba(139, 92, 246, 0.03);">
          <h4 style="font-size:0.8rem; color:var(--accent-secondary); margin-bottom:8px; display:flex; align-items:center; gap:6px;">🤖 AI Lead Scoring Model</h4>
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px; font-size:0.8rem;">
            <div>Buying Prob: <strong>${lead.aiMetrics.buyingProbability}%</strong></div>
            <div>Interest Level: <strong>${lead.aiMetrics.interestLevel}</strong></div>
            <div>Response Speed: <strong>${lead.aiMetrics.responseSpeed}</strong></div>
            <div>Budget Match: <strong>${lead.aiMetrics.budgetMatch}%</strong></div>
            <div>Location Match: <strong>${lead.aiMetrics.locationMatch}%</strong></div>
            <div>Engagement: <strong>${lead.aiMetrics.engagementScore}%</strong></div>
          </div>
        </div>
      </div>

      <!-- Requirements and Notes -->
      <div class="glass-card">
        <h4 style="font-size:0.8rem; color:var(--text-muted); margin-bottom:6px;">Requirements</h4>
        <p style="font-size:0.85rem; line-height:1.4;">${lead.requirement}</p>
        <p style="font-size:0.85rem; font-weight:600; margin-top:8px;">Timeline: <span class="badge badge-info">${lead.timeline}</span></p>
      </div>

      <!-- Action buttons -->
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <button class="glass-btn glass-btn-accent" onclick="addBroadcastAndGoToVendors('${lead.id}')">📢 Notify Vendors (Privacy Protected)</button>
        <button class="glass-btn glass-btn-secondary" onclick="triggerQuickPropertyShare('${lead.id}')">📋 Custom Property Share</button>
        <button class="glass-btn" style="border-color: var(--color-success); background: rgba(16, 185, 129, 0.05);" onclick="sendWhatsAppGreetingByStatus('${lead.id}')">💬 Send Dynamic Auto-Greeting (${lead.status})</button>
      </div>

      <!-- Property Recommendations -->
      <div class="glass-card">
        <h4 style="font-size:0.8rem; color:var(--text-muted); margin-bottom:8px; display:flex; align-items:center; gap:6px;">🏘️ Smart Property Match Engine</h4>
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${recommendations.length > 0 ? recommendations.map(p => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 0; border-bottom:1px solid rgba(255,255,255,0.05);">
              <span style="font-size:0.85rem; font-weight:600;">${p.name} (${p.location})</span>
              <span style="font-size:0.85rem; font-weight:700; color:var(--accent-primary);">₹ ${(p.price/100000).toFixed(1)} Lakhs</span>
            </div>
          `).join("") : `<div style="font-size:0.8rem; color:var(--text-muted);">No direct catalog match. Use 'Notify Vendors' broadcast.</div>`}
        </div>
      </div>

      <!-- Activity Timeline -->
      <div class="glass-card">
        <h4 style="font-size:0.8rem; color:var(--text-muted); margin-bottom:10px;">Communication History & Timeline</h4>
        <div class="timeline-flow">
          ${lead.timelineHistory.map(node => `
            <div class="timeline-node">
              <span class="timeline-time">${node.date} | Agent: ${node.actor}</span>
              <span class="timeline-title">${node.title}</span>
              <span class="timeline-desc">${node.desc}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
  
  overlay.classList.add("active");
}

function closeGlobalModal() {
  const overlay = document.getElementById("global-modal-overlay");
  if (overlay) overlay.classList.remove("active");
}

// Vendor Broadcast Trigger
function triggerVendorBroadcast(leadId) {
  const db = window.store;
  const lead = db.getState("leads").find(l => l.id === leadId);
  if (!lead) return;
  
  const verifiedVendors = db.getState("vendors").filter(v => v.verified);
  const isPrivacyEnabled = db.getState("privacyProtection") !== false;
  
  // Generate a broadcast simulation
  const broadcast = {
    id: "BRD" + Date.now(),
    leadId: lead.id,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    details: { preferredLocation: lead.preferredLocation, budget: lead.budget, propertyType: lead.propertyType },
    recipientsCount: verifiedVendors.length,
    responses: []
  };
  
  const broadcasts = db.getState("vendorBroadcasts") || [];
  broadcasts.unshift(broadcast);
  db.setState("vendorBroadcasts", broadcasts);
  
  // Record audit trail and notifications
  db.addAuditLog(null, "Vendor Broadcast", `Sent anonymous requirement broadcast for Lead [${lead.id}] to ${broadcast.recipientsCount} verified vendors.`);
  db.addNotification("System", `Broadcast matching requirement "${lead.propertyType} in ${lead.preferredLocation}" sent to vendor network.`);
  
  // Loop and dispatch mock WhatsApp messages to all brokers
  const vendors = db.getState("vendors") || [];
  verifiedVendors.forEach(v => {
    // Simulate statuses: 75% Sent, 15% Network Issue, 10% Pending
    const rand = Math.random();
    let finalStatus = "Sent";
    if (rand < 0.75) {
      finalStatus = "Sent";
    } else if (rand < 0.90) {
      finalStatus = "Network Issue";
    } else {
      finalStatus = "Pending";
    }
    v.whatsappStatus = finalStatus;
    
    // Save to global list
    const match = vendors.find(x => x.id === v.id);
    if (match) match.whatsappStatus = finalStatus;
    
    db.addNotification("WhatsApp", `Broadcast requirement matched & sent to broker ${v.name} (${v.company}) via API.`);
  });
  db.setState("vendors", vendors);
  
  // Store proof of dispatch in lead timeline history
  lead.timelineHistory.unshift({
    date: new Date().toISOString().replace('T', ' ').substring(0, 16),
    actor: "System AI",
    type: "whatsapp",
    title: "Multi-Broker Broadcast Triggered",
    desc: `Dispatched requirements to ${verifiedVendors.length} brokers. Privacy Mask: [${isPrivacyEnabled ? 'XXXXX' : lead.phone}].`
  });
  db.setState("leads", db.getState("leads"));
  
  // Dynamic browser alert message to confirm successful dispatch to all brokers
  alert(`✓ Broadcast Transmitted Successfully to Vendor Network!\n\nDetails:\n- Target Size: ${verifiedVendors.length} Verified Brokers\n- Lead Name: ${lead.name}\n- Requirements: ${lead.propertyType} inside ${lead.preferredLocation}`);

  // Simulate vendor responses after 3 seconds
  setTimeout(() => {
    simulateVendorResponse(broadcast.id);
  }, 3000);

  // Render a visual "Transmission Receipt Proof" popup modal for the user
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (overlay && wrapper) {
    wrapper.innerHTML = `
      <div class="modal-header">
        <h2 style="font-family: var(--font-display); font-weight: 700; color: var(--color-success); display:flex; align-items:center; gap:8px;">🚀 Broadcast Transmission Receipt</h2>
        <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
      </div>
      <div class="modal-body" style="font-family: monospace; font-size: 0.8rem; display:flex; flex-direction:column; gap:12px; line-height: 1.4;">
        <div style="padding:10px; background:rgba(16, 185, 129, 0.1); border:1px solid var(--color-success); border-radius:6px; color:#6ee7b7; font-weight:bold;">
          ✓ Broadcast Transmitted Successfully to Vendor Network!
        </div>
        <div>
          <strong>Transaction ID:</strong> TXN-BC-${Date.now()}<br/>
          <strong>Timestamp:</strong> ${new Date().toLocaleString()}<br/>
          <strong>Target Network Size:</strong> ${verifiedVendors.length} Verified Brokers<br/>
          <strong>Lead Reference:</strong> Client Ref #${lead.id}
        </div>
        <hr style="border:none; border-top:1px solid rgba(255,255,255,0.08);"/>
        <div>
          <strong>🔒 Privacy Protection Status:</strong><br/>
          - Customer Name: <span style="color:var(--color-warning);">Anonymized (Hidden)</span><br/>
          - Customer Phone: <span style="color:var(--color-warning);">${isPrivacyEnabled ? 'XXXXX (Masked)' : lead.phone}</span> (Hidden from brokers)
        </div>
        <hr style="border:none; border-top:1px solid rgba(255,255,255,0.08);"/>
        <div style="max-height: 120px; overflow-y:auto; display:flex; flex-direction:column; gap:4px; padding-right:5px;">
          <strong>Transmission Status Logs:</strong>
          ${verifiedVendors.map(v => `
            <div style="color:#6ee7b7;">• Sent to: ${v.name} (${v.company}) via WhatsApp API [DISPATCHED]</div>
          `).join("")}
        </div>
        <hr style="border:none; border-top:1px solid rgba(255,255,255,0.08);"/>
        <div style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">
          Proof copy stored in lead timeline history logs. All matching properties submitted by brokers will appear instantly inside your CRM matching engine.
        </div>
        <div style="display:flex; justify-content:flex-end; margin-top:12px;">
          <button class="glass-btn glass-btn-accent" style="padding: 6px 20px; font-size:0.8rem;" onclick="closeGlobalModal()">OK</button>
        </div>
      </div>
    `;
    overlay.classList.add("active");
  }
}

// Simulate Vendor Response
function simulateVendorResponse(brdId) {
  const db = window.store;
  const broadcasts = db.getState("vendorBroadcasts") || [];
  const brd = broadcasts.find(b => b.id === brdId);
  if (!brd) return;
  
  const vendor = db.getState("vendors")[0]; // Rajesh Malhotra
  
  const mockResponse = {
    vendorId: vendor.id,
    status: "Available",
    propertyName: "ECR Green Meadows Gated Villa A-9",
    price: brd.details.budget - 200000,
    commissionOffer: "2%",
    media: "green_meadows.jpg",
    notes: "Perfect sea view, completely DTCP approved. Immediate construction ready."
  };
  
  brd.responses.push(mockResponse);
  db.setState("vendorBroadcasts", broadcasts);
  
  // Log inside lead timeline too!
  const leads = db.getState("leads") || [];
  const lead = leads.find(l => l.id === brd.leadId);
  if (lead) {
    lead.timelineHistory.unshift({
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      actor: "Vendor Network",
      type: "system",
      title: `Response Received from Vendor [M* Realty]`,
      desc: `Offered: "${mockResponse.propertyName}" for ₹ ${(mockResponse.price/100000).toFixed(0)}L. Commission structure: ${mockResponse.commissionOffer}.`
    });
    db.setState("leads", leads);
  }
  
  db.addNotification("WhatsApp", `Vendor response received from ${vendor.company} for matching property request.`);
  db.addAuditLog("System AI", "Vendor Response Ingestion", `Vendor Rajesh Malhotra responded to Broadcast [${brdId}] with matching property.`);
}

// Quick Property Share Sim
function triggerQuickPropertyShare(leadId) {
  const db = window.store;
  const lead = db.getState("leads").find(l => l.id === leadId);
  const properties = db.getState("properties") || [];
  
  if (!lead) return;
  
  closeGlobalModal();
  
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Instant WhatsApp Share</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <div class="modal-body">
      <p style="font-size:0.85rem; color:var(--text-muted);">Select a property from the database. The system will compile the image library, floor plans, RERA approvals, brochure PDF, and Google Maps live coordinates and transmit it to the customer automatically.</p>
      
      <div style="display:flex; flex-direction:column; gap:10px; margin-top:12px;">
        ${properties.map(p => `
          <div class="glass-card" style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <span style="font-weight:600; font-size:0.9rem;">${p.name}</span>
              <p style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">📍 ${p.location} | ₹ ${(p.price/100000).toFixed(0)} Lakhs</p>
            </div>
            <button class="glass-btn glass-btn-accent" onclick="executeWhatsAppShare('${lead.id}', '${p.id}')" style="padding: 6px 12px; font-size: 0.75rem;">Share Dossier</button>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  overlay.classList.add("active");
}

function executeWhatsAppShare(leadId, propertyId) {
  const db = window.store;
  const lead = db.getState("leads").find(l => l.id === leadId);
  const property = db.getState("properties").find(p => p.id === propertyId);
  
  if (!lead || !property) return;
  
  closeGlobalModal();
  
  // Format message payload
  const messageBody = `
*PROPERTY SHARE INQUIRY DETAILS*
Hello ${lead.name},

Here is the complete dossier for *${property.name}* (${property.location}) compiled by our Real Estate consultant:

*Pricing:* ₹ ${(property.price / 100000).toFixed(0)} Lakhs (Negotiable: ${property.negotiable})
*Dimensions & Specs:* ${property.area} | ${property.facing}
*Amenities:* ${property.amenities.join(", ")}
*RERA Approval Status:* ${property.approvals.rera ? "Approved ✅" : "Pending ⏳"}

*Media Pack Downloads:*
- Floor Plan & Layout: [Download PDF](${property.media.floorPlan || '#'})
- Brochure: [Download Brochure](${property.media.brochure || '#'})
- Virtual 3D Tour: [Launch Virtual Walk](${property.media.virtualTour || '#'})

*Location:*
- Live Coordinate Pin: Google Maps: https://maps.google.com/?q=${property.lat},${property.lng}
- Nearby Schools: ${property.landmarks.schools}

Regards,
Rajesh Kumar (Senior Sales Consultant)
  `;
  
  // Update communication history
  lead.timelineHistory.unshift({
    date: new Date().toISOString().replace('T', ' ').substring(0, 16),
    actor: db.getState("activeUser").name,
    type: "whatsapp",
    title: `Dossier shared: ${property.name}`,
    desc: `Shared brochure package, floor plan layouts, approvals checklist, and Google maps link.`
  });
  
  db.setState("leads", db.getState("leads"));
  db.addNotification("WhatsApp", `Property dossier for "${property.name}" transmitted successfully to client ${lead.name}.`);
  db.addAuditLog(null, "WhatsApp Property Share", `Transmitted property [${property.id}] dossier package to customer [${lead.name}] via WhatsApp API.`);
  
  alert(`WhatsApp API call compiled successfully!\n\nMessage Payload dispatched to ${lead.phone}:\n\n${messageBody}`);
}

// 3. PROPERTY MANAGEMENT MODULE VIEW RENDERER
function renderProperties(container) {
  const db = window.store;
  const props = db.getState("properties") || [];
  
  // Set custom watermark background class specifically for Property Inventory
  container.className = "view-content property-inventory-view";
  
  container.innerHTML = `
    <div class="view-content">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">Master Property Catalog</h1>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Internal Direct Inventory & Vendor Listings.</p>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="glass-btn glass-btn-secondary" onclick="comparePropertiesUI()">⚖️ Compare</button>
          <button class="glass-btn glass-btn-accent" onclick="showAddPropertyModal()">+ Add Listing</button>
        </div>
      </div>

      <!-- Filters & Duplicate Detection Banner -->
      <div class="glass-panel" style="padding:15px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div class="property-filters">
          <select class="glass-input" id="prop-filter-type" style="padding: 6px 12px; font-size:0.85rem;" onchange="filterPropertiesGrid()">
            <option value="All">All Types</option>
            <option value="Villa">Villas</option>
            <option value="Plot">Plots</option>
            <option value="Apartment">Apartments</option>
            <option value="Commercial">Commercial</option>
          </select>
          <select class="glass-input" id="prop-filter-status" style="padding: 6px 12px; font-size:0.85rem;" onchange="filterPropertiesGrid()">
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Reserved">Reserved</option>
            <option value="Sold">Sold</option>
          </select>
        </div>
        
        <button class="glass-btn" style="padding: 6px 12px; font-size:0.8rem; border-color:var(--accent-secondary);" onclick="runDuplicateDetection()">🤖 Run Duplicate Listing Scan</button>
      </div>

      <!-- Grid Catalog -->
      <div class="property-grid" id="properties-grid-container">
        ${props.map(p => `
          <div class="glass-panel property-card" data-type="${p.type}" data-status="${p.status}">
            <div class="property-media-simulated">
              <div style="position:absolute; background:rgba(0,0,0,0.6); padding:4px 8px; border-radius:4px; font-size:0.7rem; font-weight:bold; top:10px; left:10px; z-index:1;">ID: ${p.id}</div>
              <span class="property-status-tag ${p.status === 'Available' ? 'prop-avail' : (p.status === 'Reserved' ? 'prop-res' : 'prop-sold')}" style="z-index:1;">${p.status}</span>
              ${
                p.media && p.media.images && p.media.images.length > 0 
                  ? `<img src="${p.media.images[0]}" class="property-media-img" style="position:absolute; top:0; left:0; width:100%; height:100%; z-index:0; opacity:0.9;"/>` 
                  : (p.media && p.media.videos && p.media.videos.length > 0
                      ? `<video src="${p.media.videos[0]}" class="property-media-img" style="position:absolute; top:0; left:0; width:100%; height:100%; z-index:0; object-fit:cover; opacity:0.9;" autoplay muted loop></video>`
                      : `<div style="font-size:2.5rem;">🏠</div>`
                    )
              }
              
              <!-- Floating Clickable Media Badges on Front Side -->
              <div style="position:absolute; bottom:8px; right:8px; z-index:2; display:flex; gap:6px;">
                ${p.media && p.media.images && p.media.images.length > 0 ? `<button type="button" class="glass-btn" style="padding:2px 6px; font-size:0.7rem; border-color:var(--accent-primary); background:rgba(0,0,0,0.65); display:flex; align-items:center; gap:2px; height:22px; color:white;" onclick="event.stopPropagation(); viewPropertyMediaViewer('${p.id}', 'images')">🖼️ ${p.media.images.length}</button>` : ''}
                ${p.media && p.media.videos && p.media.videos.length > 0 ? `<button type="button" class="glass-btn" style="padding:2px 6px; font-size:0.7rem; border-color:var(--accent-primary); background:rgba(0,0,0,0.65); display:flex; align-items:center; gap:2px; height:22px; color:white;" onclick="event.stopPropagation(); viewPropertyMediaViewer('${p.id}', 'videos')">🎥 ${p.media.videos.length}</button>` : ''}
              </div>
            </div>
            <div class="property-info-body">
              <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                <h3 class="property-title">${p.name}</h3>
              </div>
              <p style="font-size:0.8rem; color:var(--text-muted);">📍 ${p.location}</p>
              
              <div class="property-spec-chips">
                <span class="spec-chip">${p.area}</span>
                <span class="spec-chip">${p.facing}</span>
                <span class="spec-chip">${p.type}</span>
              </div>

              <!-- Approvals Verification Checklist -->
              <div style="margin-top:8px;">
                <div style="font-size:0.7rem; font-weight:600; color:var(--text-muted); margin-bottom:4px;">Legal Approvals Checklist:</div>
                <div class="approval-list">
                  <span class="approval-pill ${p.approvals.dtcp ? 'approved' : ''}">DTCP</span>
                  <span class="approval-pill ${p.approvals.cmda ? 'approved' : ''}">CMDA</span>
                  <span class="approval-pill ${p.approvals.rera ? 'approved' : ''}">RERA</span>
                  <span class="approval-pill ${p.approvals.patta ? 'approved' : ''}">Patta</span>
                  <span class="approval-pill ${p.approvals.ec ? 'approved' : ''}">EC</span>
                </div>
              </div>

              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px; padding-top:10px; border-top:1px solid rgba(255,255,255,0.05); gap: 4px;">
                <span style="font-family:var(--font-display); font-weight:700; font-size:1.05rem; color:var(--accent-primary); flex: 1;">₹ ${(p.price/100000).toFixed(0)} L</span>
                <button class="glass-btn" style="padding: 6px 10px; font-size:0.7rem;" onclick="viewPropertyDossier('${p.id}')">View</button>
                <button class="glass-btn glass-btn-secondary" style="padding: 6px 10px; font-size:0.7rem; border-color:var(--accent-secondary);" onclick="showEditPropertyFullModal('${p.id}')">✏️ Edit Property</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function filterPropertiesGrid() {
  const typeVal = document.getElementById("prop-filter-type").value;
  const statusVal = document.getElementById("prop-filter-status").value;
  
  document.querySelectorAll(".property-card").forEach(card => {
    const cardType = card.getAttribute("data-type");
    const cardStatus = card.getAttribute("data-status");
    
    let typeMatch = (typeVal === "All" || cardType.includes(typeVal));
    let statusMatch = (statusVal === "All" || cardStatus === statusVal);
    
    if (typeMatch && statusMatch) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

// Property Duplicate Listing Detection Simulation
function runDuplicateDetection() {
  const db = window.store;
  db.addAuditLog(null, "Listing Scan", "Triggered AI Duplicate Listing Scan.");
  
  // Mock check
  alert("🤖 AI Duplicate Detection Scanner results:\n\n100% Unique Catalog. No matching coordinate clusters or overlapping description profiles found.\n\nDatabase clean.");
}

// Property Compare Tool
function comparePropertiesUI() {
  const db = window.store;
  const props = db.getState("properties") || [];
  
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Property Comparer Engine</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <div class="modal-body">
      <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:12px;">Compare specifications side by side.</p>
      
      <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:12px;">
        ${props.slice(0, 3).map(p => `
          <div class="glass-card" style="display:flex; flex-direction:column; gap:8px; font-size:0.8rem;">
            <h4 style="font-size:0.9rem; font-weight:700;">${p.name}</h4>
            <div style="color:var(--accent-primary); font-weight:bold; font-size:1rem;">₹ ${(p.price/100000).toFixed(0)} L</div>
            <div>📍 <strong>Location:</strong> ${p.location}</div>
            <div>📐 <strong>Area:</strong> ${p.area}</div>
            <div>🧭 <strong>Facing:</strong> ${p.facing}</div>
            <div>🛡️ <strong>RERA Approved:</strong> ${p.approvals.rera ? 'Yes ✅' : 'No ❌'}</div>
            <div>🌳 <strong>Amenities:</strong> ${p.amenities.slice(0, 3).join(", ")}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  overlay.classList.add("active");
}

// View Property Detail Modal
function viewPropertyDossier(propId) {
  const db = window.store;
  const p = db.getState("properties").find(x => x.id === propId);
  if (!p) return;
  
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">${p.name} (Dossier)</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <div class="modal-body" style="gap:15px;">
      <div style="display:flex; justify-content:space-between; font-weight:bold;">
        <span>Price: ₹ ${(p.price/100000).toFixed(1)} Lakhs</span>
        <span class="badge badge-success">${p.status}</span>
      </div>
      <div><strong>Description:</strong><p style="font-size:0.85rem; color:var(--text-muted); margin-top:4px; line-height:1.4;">${p.description}</p></div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:0.85rem;">
        <div>📍 <strong>Location:</strong> ${p.location}</div>
        <div>🧭 <strong>Facing:</strong> ${p.facing}</div>
        <div>📐 <strong>Area:</strong> ${p.area}</div>
        <div>👤 <strong>Owner:</strong> ${p.owner}</div>
      </div>
      <div>
        <strong>Amenities:</strong>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:4px;">
          ${p.amenities.map(a => `<span class="badge badge-info" style="font-size:0.7rem;">${a}</span>`).join("")}
        </div>
      </div>
      <div>
        <strong>Nearby Infrastructure (AI Analysis):</strong>
        <p style="font-size:0.8rem; margin-top:2px;">🏥 Hospitals: ${p.landmarks.hospitals}</p>
        <p style="font-size:0.8rem; margin-top:2px;">🎓 Schools: ${p.landmarks.schools}</p>
        <p style="font-size:0.8rem; margin-top:2px;">🚇 Transit: ${p.landmarks.transit}</p>
      </div>
    </div>
  `;
  overlay.classList.add("active");
}

// Helper to mask phone numbers showing only the last 3 digits
function maskPhoneForBrokers(phone) {
  if (!phone) return "XXXXXX000";
  const digits = phone.replace(/\D/g, '');
  const last3 = digits.slice(-3);
  return "XXXXXX" + last3;
}

// 4. VENDOR NETWORK MODULE VIEW RENDERER
function renderVendors(container) {
  const db = window.store;
  const vendors = db.getState("vendors") || [];
  const broadcasts = db.getState("vendorBroadcasts") || [];
  
  // Check privacy protection flag (defaulting to enabled in app state)
  const isPrivacyEnabled = db.getState("privacyProtection") !== false;
  
  container.innerHTML = `
    <div class="view-content">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">Vendor Network & Protection</h1>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Broker-to-Broker matching portal with strict customer privacy masking.</p>
        </div>
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <div class="glass-panel" style="padding:6px 12px; display:flex; align-items:center; gap:10px;">
            <span style="font-size:0.85rem; font-weight:600; color:var(--accent-primary);">🔒 Customer Privacy Protection</span>
            <button class="glass-btn" style="padding: 6px 12px; font-size:0.75rem; border-color:${isPrivacyEnabled ? 'var(--color-success)' : 'var(--color-danger)'}" onclick="togglePrivacyFlag()">
              ${isPrivacyEnabled ? "Masking: ENABLED" : "Masking: DISABLED"}
            </button>
          </div>
          <button class="glass-btn glass-btn-accent" onclick="showAddVendorModal()">➕ Add Vendor Broker</button>
        </div>
      </div>

      <!-- Buyer Requirements Container (Combines search & inquiry list) -->
      <div class="glass-panel" style="padding:20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; flex-wrap:wrap; gap:10px;">
          <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin:0; display:flex; align-items:center; gap:8px;">💼 Buyer Requirements</h3>
          <button class="glass-btn" style="padding:5px 10px; font-size:0.75rem; border-color:var(--accent-secondary);" onclick="showAddBroadcastModal()">➕ Create Manual Broadcast Inquiry</button>
        </div>

        <!-- Ingest Search Input -->
        <div style="margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 15px;">
          <label style="font-size:0.8rem; font-weight:600; color:var(--accent-primary); display:block; margin-bottom:6px;">🔍 Search CRM Client Name to Ingest Requirements:</label>
          <div style="display:flex; gap:10px; max-width:550px;">
            <input type="text" class="glass-input" id="vendor-broadcast-search" placeholder="Type CRM Client Name (e.g. Amit)..." style="flex:1; font-size:0.8rem;" onkeypress="if (event.key === 'Enter') { event.preventDefault(); searchAndCreateBroadcast(); }"/>
            <button class="glass-btn glass-btn-accent" style="padding:6px 12px; font-size:0.75rem;" onclick="searchAndCreateBroadcast()">🔍 Search & Ingest</button>
          </div>
        </div>

        <!-- Cards List -->
        <div style="display:flex; flex-direction:column; gap:12px;">
          ${broadcasts.map(brd => {
            const lead = db.getState("leads").find(l => l.id === brd.leadId);
            const clientName = lead ? lead.name : "Client Inquirer";
            const clientPhone = lead ? lead.phone : "+91 9876543210";
            return `
              <div class="glass-card" style="border-left: 3px solid var(--accent-primary);">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-weight:600; font-size:0.9rem;">Requirement ID: ${brd.id}</span>
                  <span style="font-size:0.75rem; color:var(--text-muted);">${brd.timestamp}</span>
                </div>
                <div style="font-size:0.85rem; color:var(--text-muted); margin-top:8px;">
                  <strong>Client Name:</strong> 
                  <span style="color:var(--text-main); font-weight:600;">${clientName}</span>
                </div>
                <div style="font-size:0.8rem; color:var(--text-muted); margin-top:6px; display:flex; flex-wrap:wrap; gap:10px;">
                  <span>Type: <strong>${brd.details.propertyType}</strong></span> | 
                  <span>Preferred Region: <strong>${brd.details.preferredLocation}</strong></span> | 
                  <span>Budget Limit: <strong>₹ ${(brd.details.budget/100000).toFixed(0)}L</strong></span> |
                  <span>Client Contact: <strong style="color:var(--color-warning);">${isPrivacyEnabled ? maskPhoneForBrokers(clientPhone) : clientPhone}</strong></span>
                </div>
                
                <!-- Detailed Requirements display box matching CRM dossier style -->
                <div class="glass-card" style="margin-top: 10px; margin-bottom: 10px; background: rgba(255, 255, 255, 0.05); padding: 12px; border-radius: 8px;">
                  <h4 style="font-size:0.8rem; color:var(--text-muted); margin-bottom:6px; font-weight:600;">Requirements</h4>
                  <p style="font-size:0.85rem; line-height:1.4; color:var(--text-main); margin:0;">${lead ? lead.requirement : "No detailed requirements logged."}</p>
                  <p style="font-size:0.8rem; font-weight:600; margin-top:8px; color:var(--text-muted);">Timeline: <span class="badge badge-info" style="font-size:0.7rem;">${lead ? lead.timeline : 'Immediate'}</span></p>
                </div>
                
                <!-- Send/Dispatch & Delete Broadcast Action buttons -->
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px; border-top:1px solid rgba(255,255,255,0.05); padding-top:8px;">
                  <span style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">Inquiry Actions:</span>
                  <div style="display:flex; gap:8px;">
                    <button class="glass-btn" style="padding: 4px 10px; font-size:0.75rem; border-color:var(--color-success); background:rgba(16,185,129,0.05);" onclick="triggerVendorBroadcast('${brd.leadId}')">🚀 Send Broadcast</button>
                    <button class="glass-btn" style="padding: 4px 10px; font-size:0.75rem; border-color:var(--color-danger);" onclick="deleteBroadcast('${brd.id}')">❌ Delete</button>
                  </div>
                </div>

                <div style="margin-top:10px; font-size:0.8rem;">
                  <strong>Responses:</strong>
                  ${brd.responses.length > 0 ? brd.responses.map(resp => `
                    <div style="margin-top:6px; padding:10px; background:rgba(255,255,255,0.03); border-radius:6px; display:flex; flex-direction:column; gap:6px; border: 1px solid rgba(255,255,255,0.03);">
                      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
                        <div>
                          <span style="font-weight:600; color:var(--accent-primary);">${db.getState("vendors").find(v => v.id === resp.vendorId)?.company || 'Independent Realty'}:</span>
                          <span style="font-weight:bold; color:white;">${resp.propertyName}</span>
                          <span style="color:var(--accent-secondary); margin-left:4px;">(₹ ${(resp.price/100000).toFixed(0)}L)</span>
                        </div>
                        <div style="display:flex; align-items:center; gap:8px;">
                          <span class="badge badge-success" style="font-size:0.7rem;">${resp.status}</span>
                          <button class="glass-btn" style="padding:2px 6px; font-size:0.7rem; border-color:var(--accent-secondary); background:transparent;" onclick="editPartnerSubmission('${brd.id}', '${resp.id}')">✏️ Edit</button>
                          <button class="glass-btn" style="padding:2px 6px; font-size:0.7rem; border-color:var(--color-danger); background:transparent;" onclick="deletePartnerSubmission('${brd.id}', '${resp.id}')">🗑️ Delete</button>
                        </div>
                      </div>
                      
                      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; font-size:0.75rem; border-top:1px solid rgba(255,255,255,0.03); padding-top:6px;">
                        <div style="color:var(--text-muted);">
                          📍 Location: <strong style="color:var(--text-main); font-weight:600;">${resp.location || 'Not Specified'}</strong>
                        </div>
                        
                        <!-- Media Previews -->
                        <div style="display:flex; gap:6px; align-items:center;">
                          ${resp.media && resp.media.images && resp.media.images.length > 0 && resp.media.images[0] ? `
                            <img src="${resp.media.images[0]}" style="width:40px; height:30px; object-fit:cover; border-radius:4px; border:1px solid rgba(255,255,255,0.1); cursor:pointer;" onclick="viewPartnerResponseMedia('${brd.id}', '${resp.id}', 'images')" title="View Image Attachment"/>
                          ` : ''}
                          ${resp.media && resp.media.videos && resp.media.videos.length > 0 && resp.media.videos[0] ? `
                            <div style="width:40px; height:30px; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; border-radius:4px; border:1px solid rgba(255,255,255,0.1); cursor:pointer;" onclick="viewPartnerResponseMedia('${brd.id}', '${resp.id}', 'videos')" title="Play Video Attachment">
                              <span style="font-size:0.8rem;">🎥</span>
                            </div>
                          ` : ''}
                        </div>
                      </div>
                    </div>
                  `).join("") : `<span style="color:var(--text-muted); font-style:italic; margin-left:6px;">Waiting for responses...</span>`}
                </div>
              </div>
            `;
          }).join("")}
          ${broadcasts.length === 0 ? `<div style="font-size:0.85rem; color:var(--text-muted); font-style:italic; text-align:center; padding:20px;">No client requirements added yet. Search a client name above to ingest.</div>` : ""}
        </div>
      </div>

      <!-- 2. Vendors Directory (NOW AT BOTTOM) -->
      <div class="glass-panel" style="padding: 20px;">
        <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:15px;">Verified Broker Directory</h3>
        <div class="table-responsive">
          <table class="glass-table">
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Company</th>
                <th>Areas Covered</th>
                <th>Specialization</th>
                <th>Rating</th>
                <th>Inventory</th>
                <th>Verification</th>
                <th>WhatsApp Update</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${vendors.map(v => `
                <tr>
                  <td>
                    <div style="font-weight:600;">${v.name}</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">${v.phone}</div>
                  </td>
                  <td>${v.company}</td>
                  <td><span style="font-size:0.8rem; color:var(--text-muted);">${v.areasCovered}</span></td>
                  <td>${v.propertyTypes.join(", ")}</td>
                  <td>⭐ ${v.rating}</td>
                  <td><strong>${v.inventoryCount}</strong> props</td>
                  <td>
                    <span class="badge ${v.verified ? 'badge-success' : 'badge-danger'}">
                      ${v.verified ? 'Verified' : 'Pending'}
                    </span>
                  </td>
                  <td>
                    <span class="badge ${
                      v.whatsappStatus === 'Sent' ? 'badge-success' : 
                      (v.whatsappStatus === 'Pending' ? 'badge-warning' : 
                      (v.whatsappStatus === 'Network Issue' ? 'badge-danger' : 'badge-secondary'))
                    }" style="font-size:0.7rem;">
                      ${v.whatsappStatus || 'Not Sent'}
                    </span>
                  </td>
                  <td>
                    <div style="display:flex; gap:6px;">
                      <button class="glass-btn" style="padding:4px 8px; font-size:0.7rem; border-color:var(--accent-secondary);" onclick="showEditVendorModal('${v.id}')">✏️ Edit</button>
                      <button class="glass-btn" style="padding:4px 8px; font-size:0.7rem; border-color:var(--color-danger);" onclick="deleteVendor('${v.id}')">❌ Delete</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
              ${vendors.length === 0 ? `<tr><td colspan="9" style="text-align:center; color:var(--text-muted); font-style:italic;">No vendors registered.</td></tr>` : ""}
            </tbody>
          </table>
        </div>
      </div>
      
      <!-- Partner Broker Response & Upload Portal (Partner Side Simulation) -->
      <div class="glass-panel" style="padding:20px; margin-top:20px;">
        <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:6px; display:flex; align-items:center; gap:8px; color:var(--accent-secondary);">🤝 Vendor Partner Match Upload Portal (Broker Interface Simulation)</h3>
        <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:15px;">Simulate a partner broker uploading matching listing details (images, video, location) responding to active broadcast requirements.</p>
        
        <form onsubmit="submitPartnerUploadMatch(event)" style="display:grid; grid-template-columns:1fr 1fr; gap:15px; background:rgba(255,255,255,0.02); padding:15px; border-radius:10px; border:1px solid rgba(255,255,255,0.05);">
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Select Broadcast Requirement ID</label>
            <select class="glass-input" id="pu-broadcast-id" style="width:100%;" required>
              ${broadcasts.map(b => {
                const lead = db.getState("leads").find(l => l.id === b.leadId);
                return `<option value="${b.id}">${b.id} - ${lead ? lead.name : 'Client'} (${b.details.propertyType})</option>`;
              }).join("")}
              ${broadcasts.length === 0 ? `<option value="">No active broadcasts. Please notify vendors first.</option>` : ""}
            </select>
          </div>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Select Partner Broker Firm</label>
            <select class="glass-input" id="pu-vendor-id" style="width:100%;" required>
              ${vendors.filter(v => v.verified).map(v => `<option value="${v.id}">${v.company} (${v.name})</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Name</label>
            <input type="text" class="glass-input" id="pu-prop-name" placeholder="e.g. Royal Gated Villa B-2" required style="width:100%;"/>
          </div>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Price (Lakhs)</label>
            <input type="number" class="glass-input" id="pu-prop-price" placeholder="e.g. 250" required style="width:100%;"/>
          </div>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Exact Property Location</label>
            <input type="text" class="glass-input" id="pu-prop-location" placeholder="e.g. OMR Sholinganallur, near Junction" required style="width:100%;"/>
          </div>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Media (Local Images/Video Simulation)</label>
            <div style="display:flex; gap:8px;">
              <input type="text" class="glass-input" id="pu-prop-media" placeholder="Enter Image URL or select local file" style="flex:1; font-size:0.8rem;"/>
              <button type="button" class="glass-btn" style="font-size:0.75rem;" onclick="triggerPartnerMediaUploadSim()">📁 File</button>
            </div>
            <span style="font-size:0.65rem; color:var(--text-muted); display:block; margin-top:2px;">Supports image links or local simulated file uploads. Use .mp4 files for videos.</span>
          </div>
          <div style="grid-column:span 2; display:flex; justify-content:flex-end; margin-top:10px;">
            <button type="submit" class="glass-btn glass-btn-accent" style="padding:8px 16px;">🚀 Upload & Submit Match to Admin</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function togglePrivacyFlag() {
  const db = window.store;
  const current = db.getState("privacyProtection") !== false;
  db.setState("privacyProtection", !current);
  db.addAuditLog(null, "Security Config", `Toggled Customer Privacy Masking to [${!current}]`);
  navigateTo("vendors");
}

// 5. APPOINTMENTS & ROUTE PLANNER VIEW
function renderAppointments(container) {
  const db = window.store;
  const apts = db.getState("appointments") || [];
  
  container.innerHTML = `
    <div class="view-content">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">Appointment Scheduling & Site Visits</h1>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Office Consultations, Virtual Calls, and Site Visit Routing.</p>
        </div>
        <button class="glass-btn glass-btn-accent" onclick="scheduleAppointmentModal()">+ Add Appointment</button>
      </div>

      <div class="calendar-layout">
        <!-- Calendar Matrix Mockup -->
        <div class="glass-panel" style="padding:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
            <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem;">July 2026</h3>
            <div style="display:flex; gap:6px;">
              <button class="glass-btn" style="padding:4px 10px;">◀</button>
              <button class="glass-btn" style="padding:4px 10px;">▶</button>
            </div>
          </div>
          <div class="calendar-grid">
            <!-- Headers -->
            ${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(h => `<div class="calendar-day-header">${h}</div>`).join("")}
            <!-- Day Cells -->
            ${Array.from({length: 31}).map((_, i) => {
              const dayNum = i + 1;
              const dateStr = `2026-07-${dayNum.toString().padStart(2, '0')}`;
              // Find matches
              const dayEvents = apts.filter(a => a.dateTime.startsWith(dateStr));
              return `
                <div class="calendar-day-cell">
                  <span class="calendar-day-num">${dayNum}</span>
                  ${dayEvents.map(ev => `
                    <div class="calendar-event" style="background:${ev.type === 'Site Visit' ? 'var(--color-success)' : 'var(--accent-primary)'}" onclick="showRoutePlan('${ev.id}')">
                      ${ev.customerName.split(' ')[0]} - ${ev.type.substring(0, 4)}
                    </div>
                  `).join("")}
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Site Visit Route Optimizer -->
        <div class="glass-panel" style="padding:20px; display:flex; flex-direction:column; gap:14px;">
          <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; display:flex; align-items:center; gap:6px;">🤖 AI Site Visit Route Planner</h3>
          <p style="font-size:0.8rem; color:var(--text-muted);">Select a scheduled site visit event to load the optimized geographical route sequence.</p>
          
          <div id="route-planner-map-slot">
            <div class="simulated-map-container">
              <!-- SVG map grid vector -->
              <svg class="simulated-map-bg" viewBox="0 0 100 100">
                <path d="M10,20 L90,20 M10,50 L90,50 M10,80 L90,80 M20,10 L20,90 M50,10 L50,90 M80,10 L80,90" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
              </svg>
              <div style="font-size:0.8rem; color:var(--text-muted); font-weight:600;">No route loaded. Select an event.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function showRoutePlan(aptId) {
  const db = window.store;
  const apt = db.getState("appointments").find(a => a.id === aptId);
  if (!apt) return;
  
  const mapSlot = document.getElementById("route-planner-map-slot");
  if (!mapSlot) return;
  
  // Find employee name for assigned executive
  const exec = db.getState("employees").find(e => e.id === apt.executiveId);
  const execName = exec ? exec.name : "Sales Consultant";
  
  mapSlot.innerHTML = `
    <!-- Top Right Location Details & Schedule Card -->
    <div class="glass-card" style="background:rgba(255, 255, 255, 0.05); border:1px solid var(--accent-primary); border-radius:10px; padding:12px; margin-bottom:12px; display:flex; flex-direction:column; gap:6px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:0.75rem; font-weight:bold; color:var(--accent-primary);">${apt.type}</span>
        <span style="font-size:0.7rem;" class="badge badge-success">${apt.status}</span>
      </div>
      <div style="font-size:0.95rem; font-weight:700; color:var(--text-main);">${apt.customerName}</div>
      <div style="font-size:0.85rem; color:var(--text-muted); display:flex; align-items:flex-start; gap:4px; margin-top:2px;">
        <span>📍</span>
        <strong style="color:var(--color-warning);">${apt.location}</strong>
      </div>
      <div style="font-size:0.75rem; color:var(--text-muted); margin-top:4px; border-top:1px solid rgba(255,255,255,0.05); padding-top:6px;">
        🕒 <strong>Time:</strong> ${apt.dateTime.replace('T', ' ')}<br/>
        👤 <strong>Assigned Executive:</strong> ${execName}
      </div>
    </div>

    <div class="simulated-map-container" style="border-color:var(--accent-primary); position:relative; overflow:hidden;">
      <!-- SVG dynamic path -->
      <svg class="simulated-map-bg" viewBox="0 0 100 100" style="opacity: 0.5;">
        <path d="M10,20 L90,20 M10,50 L90,50 M10,80 L90,80 M20,10 L20,90 M50,10 L50,90 M80,10 L80,90" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
        <!-- Route coordinates -->
        <polyline points="20,20 50,50 80,80" fill="none" stroke="var(--accent-primary)" stroke-width="3" stroke-dasharray="2,2"/>
        
        <!-- Waypoint indicators -->
        <circle cx="20" cy="20" r="4" fill="var(--color-success)"/>
        <circle cx="50" cy="50" r="4" fill="var(--color-warning)"/>
        <circle cx="80" cy="80" r="4" fill="var(--color-danger)"/>
      </svg>
      <div style="position:absolute; bottom:10px; left:10px; background:rgba(0,0,0,0.8); border-radius:6px; padding:6px; font-size:0.7rem; max-width:90%;">
        <strong>Optimized PathSequence:</strong><br/>
        ${apt.route.map((node, i) => `${i+1}. ${node}`).join(" → ")}
      </div>
      <div style="position:absolute; top:10px; right:10px; font-size:0.7rem;" class="badge badge-success">Google Maps Sync Ok</div>
    </div>
  `;
  
  db.addAuditLog(null, "Route Optimization", `Generated optimized route path sequence for Appointment [${aptId}] (${apt.customerName}).`);
}

// 6. HR MANAGEMENT MODULE VIEW RENDERER
function renderHR(workspace) {
  const db = window.store;
  const employees = db.getState("employees") || [];
  
  workspace.innerHTML = `
    <div class="view-content">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">HR & Executive Management</h1>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Commission metrics, roles, and GPS-tracked check-ins.</p>
        </div>
      </div>

      <!-- Employees Directory -->
      <div class="glass-panel" style="padding: 20px;">
        <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:15px;">Branch Employees List</h3>
        <div class="table-responsive">
          <table class="glass-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Role</th>
                <th>Branch</th>
                <th>Attendance</th>
                <th>Field Coordinates</th>
                <th>Commissions Earned</th>
              </tr>
            </thead>
            <tbody>
              ${employees.map(emp => `
                <tr>
                  <td>
                    <div style="display:flex; align-items:center; gap:8px;">
                      <div class="user-avatar" style="width:32px; height:32px; font-size:0.75rem; background:var(--accent-primary);">${emp.avatar}</div>
                      <span style="font-weight:600;">${emp.name}</span>
                    </div>
                  </td>
                  <td>${emp.role}</td>
                  <td>${emp.branch}</td>
                  <td><span class="badge ${emp.attendance === 'Checked In' ? 'badge-success' : (emp.attendance === 'On Field' ? 'badge-info' : 'badge-danger')}">${emp.attendance}</span></td>
                  <td>
                    ${emp.gps ? `<span style="font-family:monospace; font-size:0.75rem;">${emp.gps.lat.toFixed(4)}, ${emp.gps.lng.toFixed(4)} (${emp.gps.time})</span>` : 'N/A'}
                  </td>
                  <td><strong>₹ ${(emp.commission/100000).toFixed(2)} Lakhs</strong></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// 7. PROJECT MANAGEMENT MODULE VIEW RENDERER
function renderProjects(workspace) {
  const db = window.store;
  const projects = db.getState("projects") || [];
  
  workspace.innerHTML = `
    <div class="view-content">
      <div>
        <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">Project Infrastructure Hub</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Kanban boards and developmental milestones for Real Estate sites.</p>
      </div>

      ${projects.map(proj => `
        <div class="glass-panel" style="padding:20px; display:flex; flex-direction:column; gap:20px;">
          <!-- Header and Progress -->
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <h2 style="font-family:var(--font-display); font-weight:700; font-size:1.3rem;">${proj.name}</h2>
              <span style="font-size:0.75rem; color:var(--text-muted);">Development Code: ${proj.id}</span>
            </div>
            <div style="width:250px; text-align:right;">
              <span style="font-size:0.8rem; font-weight:600; color:var(--accent-primary);">${proj.progress}% Phase Completed</span>
              <div style="height:6px; border-radius:3px; background:rgba(255,255,255,0.05); overflow:hidden; margin-top:4px;">
                <div style="width:${proj.progress}%; height:100%; background:linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));"></div>
              </div>
            </div>
          </div>

          <!-- Milestones tracker -->
          <div class="glass-card">
            <h4 style="font-size:0.8rem; color:var(--text-muted); margin-bottom:10px;">Phase Milestones Tracker</h4>
            <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; font-size:0.75rem;">
              ${proj.milestones.map(m => `
                <div style="display:flex; align-items:center; gap:6px;">
                  <span style="color:${m.status === 'Completed' ? 'var(--color-success)' : (m.status === 'In Progress' ? 'var(--color-warning)' : 'var(--text-muted)')}; font-weight:bold;">
                    ${m.status === 'Completed' ? '●' : '○'}
                  </span>
                  <span>${m.name}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Mini Tasks board -->
          <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:16px;">
            ${["todo", "progress", "done"].map(status => {
              const tasks = proj.tasks.filter(t => t.status === status);
              return `
                <div class="glass-card" style="min-height:120px; display:flex; flex-direction:column; gap:8px;">
                  <div style="font-weight:600; font-size:0.8rem; text-transform:uppercase; color:var(--text-muted); border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:4px;">
                    ${status === 'todo' ? 'To Do' : (status === 'progress' ? 'In Progress' : 'Completed')}
                  </div>
                  ${tasks.map(t => `
                    <div style="padding:8px; background:rgba(255,255,255,0.03); border-radius:6px; font-size:0.75rem; border-left:2px solid ${t.priority === 'High' ? 'var(--color-danger)' : 'var(--accent-primary)'};">
                      <div style="font-weight:600; margin-bottom:2px;">${t.title}</div>
                      <div style="display:flex; justify-content:space-between; color:var(--text-muted); font-size:0.65rem; margin-top:6px;">
                        <span>👤 ${t.assignee}</span>
                        <span class="badge ${t.priority === 'High' ? 'badge-danger' : 'badge-info'}" style="font-size:0.6rem; padding:1px 4px;">${t.priority}</span>
                      </div>
                    </div>
                  `).join("")}
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

// 8. FINANCE HUB VIEW RENDERER
function renderFinance(workspace) {
  const db = window.store;
  const fin = db.getState("finance") || {};
  
  workspace.innerHTML = `
    <div class="view-content">
      <div>
        <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">Financial Ledger & ERP Ledger</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Commission allocations, expenses, cashflows, and GST tax metrics.</p>
      </div>

      <!-- Financial Metrics Grid -->
      <div class="stats-grid">
        <div class="glass-panel stat-card" style="padding: 20px;">
          <div class="stat-header"><span>TOTAL REVENUE</span></div>
          <div class="stat-value">₹ ${(fin.revenue / 100000).toFixed(2)} L</div>
        </div>
        <div class="glass-panel stat-card" style="padding: 20px;">
          <div class="stat-header"><span>OPERATIONAL EXPENSES</span></div>
          <div class="stat-value" style="color:var(--color-danger);">₹ ${(fin.expenses / 100000).toFixed(2)} L</div>
        </div>
        <div class="glass-panel stat-card" style="padding: 20px;">
          <div class="stat-header"><span>COMMISSION RECIEVED</span></div>
          <div class="stat-value" style="color:var(--color-success);">₹ ${(fin.commissionsReceived / 100000).toFixed(2)} L</div>
        </div>
        <div class="glass-panel stat-card" style="padding: 20px;">
          <div class="stat-header"><span>COMMISSIONS PAYABLE</span></div>
          <div class="stat-value" style="color:var(--color-warning);">₹ ${(fin.commissionsPayable / 100000).toFixed(2)} L</div>
        </div>
      </div>

      <!-- Transactions list -->
      <div class="glass-panel" style="padding:20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
          <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem;">Cash Transaction Ledger</h3>
          <button class="glass-btn" style="padding:6px 12px; font-size:0.75rem;" onclick="exportGSTReport()">📄 Export GST Report</button>
        </div>
        <div class="table-responsive">
          <table class="glass-table">
            <thead>
              <tr>
                <th>Tx ID</th>
                <th>Type</th>
                <th>Category</th>
                <th>Entity/Party</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${fin.transactions.map(tx => `
                <tr>
                  <td><code>${tx.id}</code></td>
                  <td><span class="badge ${tx.type === 'Revenue' ? 'badge-success' : 'badge-danger'}">${tx.type}</span></td>
                  <td>${tx.category}</td>
                  <td>${tx.party}</td>
                  <td>${tx.date}</td>
                  <td><strong>₹ ${(tx.amount/100000).toFixed(2)} L</strong></td>
                  <td><span class="badge badge-info">${tx.status}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function exportGSTReport() {
  const db = window.store;
  db.addAuditLog(null, "Tax Compliance", "Exported GST Transaction Report as PDF/CSV.");
  alert("GST Reconciliation Report compiled successfully!\n\n18% IGST calculated on standard commissions.\nExport file queued for download: RE_OS_GST_Q2_2026.csv");
}

// 9. SECURE DOCUMENTS & OCR CHECK
function renderDocuments(workspace) {
  const db = window.store;
  const docs = db.getState("documents") || [];
  
  workspace.innerHTML = `
    <div class="view-content">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">Smart Document Vault</h1>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Automated approval scans (OCR check), legal contracts, and digital signatures.</p>
        </div>
        <button class="glass-btn glass-btn-accent" onclick="uploadDummyDocumentModal()">+ Upload Doc</button>
      </div>

      <!-- Docs Listing -->
      <div class="glass-panel" style="padding:20px;">
        <div class="table-responsive">
          <table class="glass-table">
            <thead>
              <tr>
                <th>Document File</th>
                <th>Category</th>
                <th>Uploaded At</th>
                <th>RERA/CMDA OCR Scan</th>
                <th>Signature Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${docs.map(doc => `
                <tr>
                  <td>
                    <div style="font-weight:600;">📄 ${doc.name}</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">Ref: ${doc.relatedId}</div>
                  </td>
                  <td><span class="badge badge-info">${doc.category}</span></td>
                  <td>${doc.uploadedAt}</td>
                  <td>
                    <span class="badge ${doc.status === 'Verified' ? 'badge-success' : 'badge-warning'}">
                      ${doc.status}
                    </span>
                  </td>
                  <td>
                    <span class="badge ${doc.signature === 'E-Signed' ? 'badge-success' : 'badge-danger'}">
                      ${doc.signature}
                    </span>
                  </td>
                  <td>
                    <div style="display:flex; gap:6px;">
                      ${doc.signature === 'Unsigned' ? `<button class="glass-btn" style="padding:4px 8px; font-size:0.7rem;" onclick="openSigningPad('${doc.id}')">✍️ Sign</button>` : ''}
                      <button class="glass-btn" style="padding:4px 8px; font-size:0.7rem;" onclick="runOCRScan('${doc.id}')">🔍 Check</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function runOCRScan(docId) {
  const db = window.store;
  const doc = db.getState("documents").find(d => d.id === docId);
  if (!doc) return;
  
  db.addAuditLog(null, "OCR Inspection", `Triggered OCR verification scan for Document [${docId}].`);
  
  // OCR Sim results
  alert(`🤖 OCR Verification Engine Results:\n\nDocument: ${doc.name}\n- DTCP Registration Code: FOUND\n- CMDA Gated Layout Approval Stamp: DETECTED\n- RERA Compliance Cert: CONFIRMED\n- Missing EC Clearance: WARNING (Applies to Tambaram inventory only)\n\nScan rating: 95% Legally Cleared.`);
  
  if (doc.status !== "Verified") {
    doc.status = "Verified";
    db.setState("documents", db.getState("documents"));
    navigateTo("documents");
  }
}

// Upload Document Modal and Submission handlers
function uploadDummyDocumentModal() {
  const db = window.store;
  const leads = db.getState("leads") || [];
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;

  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Upload New Document</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <form onsubmit="submitUploadedDocumentForm(event)">
      <div class="modal-body" style="display:flex; flex-direction:column; gap:12px;">
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Select File</label>
          <input type="file" class="glass-input" required id="ud-file" style="width:100%;" onchange="autoPopulateDocName(this)"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Document Name</label>
          <input type="text" class="glass-input" required id="ud-name" placeholder="e.g. Aadhaar_Card.pdf" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Category</label>
          <select class="glass-input" id="ud-category" style="width:100%;">
            <option>Agreement</option>
            <option>KYC</option>
            <option>Legal</option>
            <option>Blueprint</option>
            <option>RERA Approval</option>
          </select>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Related Client (Optional)</label>
          <select class="glass-input" id="ud-related" style="width:100%;">
            <option value="General">None (General Document)</option>
            ${leads.map(l => `<option value="${l.id}">${l.name} (${l.id})</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="glass-btn" onclick="closeGlobalModal()">Cancel</button>
        <button type="submit" class="glass-btn glass-btn-accent">Upload & OCR Check</button>
      </div>
    </form>
  `;
  overlay.classList.add("active");
}

function autoPopulateDocName(input) {
  if (input.files && input.files[0]) {
    const nameInput = document.getElementById("ud-name");
    if (nameInput) nameInput.value = input.files[0].name;
  }
}

function submitUploadedDocumentForm(ev) {
  ev.preventDefault();
  const db = window.store;
  const docs = db.getState("documents") || [];
  
  const name = document.getElementById("ud-name").value;
  const category = document.getElementById("ud-category").value;
  const relatedId = document.getElementById("ud-related").value;
  
  const newDoc = {
    id: "DOC" + (600 + docs.length + 1),
    name,
    category,
    relatedId,
    status: "Verified",
    signature: "Unsigned",
    uploadedAt: new Date().toISOString().substring(0, 10)
  };
  
  docs.push(newDoc);
  db.setState("documents", docs);
  db.addAuditLog(null, "Document Upload", `Uploaded secure document: [${name}] under category [${category}].`);
  db.addNotification("System", `New document "${name}" uploaded successfully. OCR scan passed.`);
  
  closeGlobalModal();
  navigateTo("documents");
  alert(`✓ Document "${name}" uploaded successfully!\n\nAI OCR scan executed & verified details.`);
}

// Open E-Sign Drawing modal
function openSigningPad(docId) {
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">E-Signature Pad</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <div class="modal-body" style="align-items:center;">
      <p style="font-size:0.85rem; color:var(--text-muted); align-self:flex-start;">Draw your signature inside the box below to sign the agreement securely.</p>
      
      <canvas id="esign-canvas" width="400" height="150" style="border: 2px dashed var(--glass-border); border-radius:8px; background:rgba(0,0,0,0.1); cursor:crosshair;"></canvas>
      
      <div style="display:flex; gap:10px; margin-top:12px;">
        <button class="glass-btn" onclick="clearSignCanvas()">Clear</button>
        <button class="glass-btn glass-btn-accent" onclick="saveSignature('${docId}')">Save & E-Sign</button>
      </div>
    </div>
  `;
  overlay.classList.add("active");
  
  // Signature Drawing logic
  const canvas = document.getElementById("esign-canvas");
  const ctx = canvas.getContext("2d");
  let drawing = false;
  
  ctx.strokeStyle = "#3b82f6";
  ctx.lineWidth = 3;
  
  canvas.addEventListener("mousedown", () => drawing = true);
  canvas.addEventListener("mouseup", () => { drawing = false; ctx.beginPath(); });
  canvas.addEventListener("mousemove", drawSig);
  
  function drawSig(e) {
    if (!drawing) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  }
}

function clearSignCanvas() {
  const canvas = document.getElementById("esign-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

function saveSignature(docId) {
  const db = window.store;
  const docs = db.getState("documents") || [];
  const doc = docs.find(d => d.id === docId);
  if (doc) {
    doc.signature = "E-Signed";
    db.setState("documents", docs);
    db.addAuditLog(null, "E-Signature Auth", `Signed Document [${docId}] digitally via Secure Pad.`);
    db.addNotification("System", `Agreement file "${doc.name}" digitally e-signed by client/executive.`);
  }
  closeGlobalModal();
  navigateTo("documents");
}

// 10. CENTRAL AI PLAYGROUND VIEW
function renderAIIntelligence(workspace) {
  workspace.innerHTML = `
    <div class="view-content">
      <div>
        <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">AI Operating Agent</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Automate agreements, pitch decks, proposals, and marketing content using real-time inventory contexts.</p>
      </div>

      <div class="marketing-grid">
        <!-- Preset generators -->
        <div class="glass-panel" style="padding:20px; display:flex; flex-direction:column; gap:12px;">
          <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:8px;">AI Prompts Generator</h3>
          
          <button class="glass-btn" style="text-align:left; display:block; width:100%;" onclick="runAIGenerator('sales-pitch')">📣 Generate Sales Pitch</button>
          <button class="glass-btn" style="text-align:left; display:block; width:100%;" onclick="runAIGenerator('proposal')">📄 Generate Investment Proposal</button>
          <button class="glass-btn" style="text-align:left; display:block; width:100%;" onclick="runAIGenerator('price-prediction')">📈 AI Property Price Predictor</button>
          <button class="glass-btn" style="text-align:left; display:block; width:100%;" onclick="runAIGenerator('legal-agreement')">⚖️ Generate Sale Agreement Draft</button>
        </div>

        <!-- Chat Output Terminal -->
        <div class="glass-panel" style="padding:20px; display:flex; flex-direction:column; gap:14px; min-height:400px;">
          <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem;">AI Intelligence Playground Console</h3>
          <div id="ai-playground-console" style="flex:1; background:rgba(0,0,0,0.2); border:1px solid var(--glass-border); border-radius:8px; padding:16px; overflow-y:auto; font-family:monospace; font-size:0.85rem; line-height:1.5;">
            [SYSTEM AI STATUS: ONLINE]<br/>
            Select one of the AI generator templates on the left or type your customized query in the prompt bar below...
          </div>
          <div style="display:flex; gap:10px;">
            <input type="text" class="glass-input" id="ai-custom-prompt" placeholder="Ask AI: e.g. Predict price of land in ECR Chennai in 2028..." style="flex:1;"/>
            <button class="glass-btn glass-btn-accent" onclick="submitCustomAIPrompt()">Submit</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function runAIGenerator(type) {
  const consoleSlot = document.getElementById("ai-playground-console");
  if (!consoleSlot) return;
  
  consoleSlot.innerHTML = `<span style="color:var(--accent-secondary);">[AI AGENT THINKING...]</span>`;
  
  setTimeout(() => {
    switch (type) {
      case "sales-pitch":
        consoleSlot.innerHTML = `
*AI GENERATED SALES PITCH: OCEAN MIST PREMIUM VILLAS ECR*<br/>
============================================================<br/>
"Good morning Dr. Raghavan, I hope you are doing well. I wanted to highlight an exclusive sea-facing 4 BHK villa at Ocean Mist ECR, right in your preferred zone. This direct developer inventory offers a 3200 sqft layout with a private pool and high-end solar infrastructure. Fully CMDA/RERA certified. We are offering a limited 5% booking incentive. Would you like to schedule a virtual tour this evening?"<br/><br/>
<button class="glass-btn" style="padding: 4px 8px; font-size:0.7rem;" onclick="copyToClipboard(this)">Copy Pitch</button>
        `;
        break;
      case "proposal":
        consoleSlot.innerHTML = `
*AI INVESTMENT PROPOSAL SUMMARY: CHENNAI OMR RESIDENCY PALMS*<br/>
================================================================<br/>
- **Property Type:** 3 BHK Luxury Apartment<br/>
- **Financial Profile:** Purchase Price: ₹ 88 Lakhs | Estimated Monthly Rental Yield: ₹ 35,000<br/>
- **Annual Appreciation Index:** +8.2% based on Sholinganallur infrastructure developments (upcoming Phase 2 Metro connectivity).<br/>
- **Legal Rating:** 100% CMDA, RERA, Patta registered. Approved by leading financial agencies.<br/><br/>
<button class="glass-btn" style="padding: 4px 8px; font-size:0.7rem;" onclick="copyToClipboard(this)">Copy Proposal</button>
        `;
        break;
      case "price-prediction":
        consoleSlot.innerHTML = `
*AI PROPERTY VALUATION & PRICE PREDICTOR*<br/>
===================================================<br/>
- **Target Submarket:** Tambaram West corridor, Chennai<br/>
- **Current Average Rate:** ₹ 3,200 - ₹ 3,600 / sqft (Plot layout)<br/>
- **AI Growth Forecast (2026 - 2029):** +24.5% cumulative appreciation.<br/>
- **Catalyst Factors:** Integration of Tambaram-Vandalur elevated highway and new IT corridor expansions.<br/>
- **Recommendation:** Strong buy on Sandalwood Gated Plots at the current entry point of ₹ 42 Lakhs.<br/><br/>
<button class="glass-btn" style="padding: 4px 8px; font-size:0.7rem;" onclick="copyToClipboard(this)">Copy Analysis</button>
        `;
        break;
      case "legal-agreement":
        consoleSlot.innerHTML = `
*AI DRAFT AGREEMENT FOR SALE (MOCK CLAUSE)*<br/>
===================================================<br/>
"This Agreement for Sale is executed on 02 July 2026 between Green Horizon Developers (Seller) and Dr. K. Raghavan (Buyer). Seller agrees to convey property PRP2001 (Ocean Mist Villa No 4) for a total consideration of ₹ 2,45,00,000. Seller covenants that the property has secured RERA registration (Cert: ECR/TN/2025/110) and is free from all encumbrances..."<br/><br/>
<button class="glass-btn" style="padding: 4px 8px; font-size:0.7rem;" onclick="copyToClipboard(this)">Copy Agreement Draft</button>
        `;
        break;
    }
  }, 1000);
}

function submitCustomAIPrompt() {
  const promptInput = document.getElementById("ai-custom-prompt");
  const consoleSlot = document.getElementById("ai-playground-console");
  if (!promptInput || !consoleSlot || !promptInput.value.trim()) return;
  
  const query = promptInput.value;
  consoleSlot.innerHTML = `<span style="color:var(--accent-secondary);">[PROCESSING PROMPT: "${query}"...]</span>`;
  promptInput.value = "";
  
  setTimeout(() => {
    consoleSlot.innerHTML = `
*AI AGENT RESPONSE FOR: "${query}"*<br/>
======================================================<br/>
"Based on recent database logs and micro-market analysis, Chennai submarkets are showing a heavy bias towards gated residential layouts with CMDA/DTCP approvals. In Tambaram, average search queries are centered on plots under 50 Lakhs. Suggest focusing Facebook and WhatsApp campaigns on these specifications to maximize lead ingest rates."
    `;
  }, 1000);
}

function copyToClipboard(btn) {
  alert("Copied to clipboard!");
}

// 11. WHATSAPP AUTOMATION PANEL
function renderWhatsApp(workspace) {
  workspace.innerHTML = `
    <div class="view-content" style="padding: 0;">
      <div class="chat-layout">
        <!-- Sidebar threads -->
        <div class="chat-sidebar">
          <div style="padding: 16px; border-bottom:1px solid var(--glass-border);">
            <input type="text" class="glass-input" placeholder="Search chats..." style="width:100%; font-size:0.8rem;"/>
          </div>
          <div class="chat-thread-list">
            <div class="chat-thread-item active">
              <div class="user-avatar" style="width:36px; height:36px; font-size:0.8rem; background:var(--accent-primary);">AS</div>
              <div class="chat-thread-info">
                <span class="chat-thread-name">Amit Sharma</span>
                <span class="chat-thread-preview">Thanks, scheduling site visit tomorrow</span>
              </div>
            </div>
            <div class="chat-thread-item">
              <div class="user-avatar" style="width:36px; height:36px; font-size:0.8rem; background:var(--accent-secondary);">KR</div>
              <div class="chat-thread-info">
                <span class="chat-thread-name">Dr. K. Raghavan</span>
                <span class="chat-thread-preview">Please verify RERA certificate details</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Chat feed -->
        <div class="chat-main">
          <div class="chat-header">
            <div>
              <span style="font-weight:600; font-size:0.95rem;">Amit Sharma</span>
              <span style="display:block; font-size:0.75rem; color:var(--color-success);">● Online</span>
            </div>
            <div style="display:flex; gap:10px;">
              <button class="glass-btn" style="padding:6px 12px; font-size:0.75rem;" onclick="triggerQuickPropertyShare('LD1001')">📄 Share Catalog Property</button>
            </div>
          </div>
          
          <div class="chat-feed">
            <div class="chat-bubble chat-bubble-received">
              Hello, I am looking for 3 BHK apartments near OMR tech parks. My budget is around 85 Lakhs.
              <div class="chat-bubble-timestamp">02:14 PM</div>
            </div>
            <div class="chat-bubble chat-bubble-sent">
              Hello Amit Sharma. Thank you for contacting us. Our Real Estate Consultant will contact you shortly. Meanwhile you can explore our available properties. Regards, RealEstateOS Group.
              <div class="chat-bubble-timestamp">02:15 PM</div>
            </div>
            <div class="chat-bubble chat-bubble-received">
              Thanks, scheduling site visit tomorrow
              <div class="chat-bubble-timestamp">04:30 PM</div>
            </div>
          </div>

          <div class="chat-input-area">
            <input type="text" class="glass-input" id="whatsapp-input-sim" placeholder="Type a message or select template..."/>
            <button class="glass-btn glass-btn-accent" onclick="simulateSendWhatsAppChat()">Send</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function simulateSendWhatsAppChat() {
  const inp = document.getElementById("whatsapp-input-sim");
  if (!inp || !inp.value.trim()) return;
  
  const text = inp.value;
  inp.value = "";
  
  const feed = document.querySelector(".chat-feed");
  if (feed) {
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble chat-bubble-sent";
    bubble.innerHTML = `${text}<div class="chat-bubble-timestamp">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>`;
    feed.appendChild(bubble);
    feed.scrollTop = feed.scrollHeight;
  }
}

// 12. EMAIL AUTOMATION MODULE
function renderEmail(workspace) {
  workspace.innerHTML = `
    <div class="view-content">
      <div>
        <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">Email Campaigns & Marketing</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Blast campaigns to target lists and track conversions.</p>
      </div>

      <div class="glass-panel" style="padding:20px;">
        <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:15px;">Active Campaigns</h3>
        
        <div style="display:flex; flex-direction:column; gap:16px;">
          <div class="glass-card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <h4 style="font-weight:600; font-size:0.95rem;">ECR Luxury Villa Pitch</h4>
              <p style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">Target List: High-Net-Worth Leads | Dispatched: 2026-07-02</p>
            </div>
            <div style="display:flex; gap:20px; text-align:center;">
              <div>
                <span style="font-weight:700; font-size:1.1rem; color:var(--accent-primary);">82%</span>
                <p style="font-size:0.65rem; color:var(--text-muted);">Open Rate</p>
              </div>
              <div>
                <span style="font-weight:700; font-size:1.1rem; color:var(--color-success);">34%</span>
                <p style="font-size:0.65rem; color:var(--text-muted);">Click Rate</p>
              </div>
              <div>
                <span style="font-weight:700; font-size:1.1rem; color:var(--color-warning);">15%</span>
                <p style="font-size:0.65rem; color:var(--text-muted);">Unsub</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 13. MARKETING AI HUB
function renderMarketingAI(workspace) {
  workspace.innerHTML = `
    <div class="view-content">
      <div>
        <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">Marketing AI Engine</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Input a property domain or project niche and generate a complete marketing suite instantly.</p>
      </div>

      <div class="marketing-grid">
        <div class="glass-panel" style="padding:20px; display:flex; flex-direction:column; gap:12px;">
          <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:8px;">Niche Specifier</h3>
          
          <div>
            <label style="font-size:0.8rem; color:var(--text-muted); display:block; margin-bottom:6px;">Select Property Domain:</label>
            <select class="glass-input" id="mkt-domain-select" style="width:100%;">
              <option value="luxury-villas">ECR Luxury Sea-Facing Villas</option>
              <option value="plots">Tambaram Gated Community Plots</option>
              <option value="apartments">OMR 3 BHK Smart Apartments</option>
            </select>
          </div>
          
          <button class="glass-btn glass-btn-accent" style="width:100%; margin-top:12px;" onclick="generateMarketingContent()">🤖 Build Marketing Suite</button>
        </div>

        <div class="glass-panel" style="padding:20px; display:flex; flex-direction:column; gap:16px;">
          <div class="marketing-results-tabs">
            <button class="marketing-tab-btn active" onclick="switchMktTab(this, 'social-ads')">Social Ads</button>
            <button class="marketing-tab-btn" onclick="switchMktTab(this, 'seo-keywords')">SEO & Keywords</button>
            <button class="marketing-tab-btn" onclick="switchMktTab(this, 'blog-articles')">Blog Draft</button>
          </div>
          
          <div id="mkt-result-pane" style="flex:1; background:rgba(0,0,0,0.1); border-radius:8px; padding:16px; font-size:0.85rem; line-height:1.5;">
            Click "Build Marketing Suite" to run the generator on the selected domain.
          </div>
        </div>
      </div>
    </div>
  `;
}

function generateMarketingContent() {
  const selectVal = document.getElementById("mkt-domain-select").value;
  const db = window.store;
  db.addAuditLog(null, "Marketing Gen", `Generated complete AI Marketing Pack for domain [${selectVal}]`);
  
  // Cache content based on domain choice
  window.currentMarketingCache = {
    domain: selectVal,
    "social-ads": selectVal === "luxury-villas" ? 
      `<strong>📢 INSTAGRAM & FACEBOOK POSTER DESIGNS:</strong><br/>
      *Visual Concept:* A high-fidelity drone view of a beachfront infinity pool sunset, styled with glassmorphism border tags.<br/>
      *Overlay Headline:* "Ocean Mist ECR: Where Luxury Meets the Shore."<br/>
      *Primary Caption:* Wake up to morning waves. 4 BHK custom beachfront villas off Adyar with private elevator, home automation, and CMDA/RERA clear certifications.<br/>
      *CTA:* 📥 Send Direct WhatsApp Message to book VVIP preview.<br/><br/>
      <strong>👔 LINKEDIN CORPORATE AD COPY:</strong><br/>
      *Headline:* Asset Diversification: Sea-Facing Real Estate in Chennai ECR.<br/>
      *Primary Text:* Chennai's high-net-worth tech community is transitioning to primary beachside villas. Ocean Mist offers stable appreciation forecasts and RERA security.<br/>
      *CTA:* Download Investment Report PDF.` :
      selectVal === "plots" ?
      `<strong>📢 INSTAGRAM & FACEBOOK POSTER DESIGNS:</strong><br/>
      *Visual Concept:* High-contrast text layout overlaying a gated archway design with lush landscaping.<br/>
      *Overlay Headline:* "Tambaram Plots: Chennai's High-Growth Zone under 50 Lakhs."<br/>
      *Primary Caption:* Build your dream layout in West Tambaram. Gated community plots equipped with blacktop roads, LED street lighting, and direct CMDA/DTCP approvals.<br/>
      *CTA:* 📞 Schedule callback to secure early-bird plot options.` :
      `<strong>📢 INSTAGRAM & FACEBOOK POSTER DESIGNS:</strong><br/>
      *Visual Concept:* Modern interior layout displaying smart-home modular automation panel lights.<br/>
      *Overlay Headline:* "Smart Living in OMR: 3 BHK Luxury Apartments."<br/>
      *Primary Caption:* Walk to your tech park. 3 BHK modular smart homes with clubhouse, infinity pool, and Phase 2 metro station access.<br/>
      *CTA:* Book private walkthrough video tour.`,
      
    "seo-keywords": selectVal === "luxury-villas" ?
      `<strong>🏷️ SEO KEYWORDS:</strong><br/>
      1. Sea view villa ECR Chennai<br/>2. Beachfront luxury villa off Adyar<br/>3. RERA approved beach villa Chennai<br/>4. CMDA certified luxury home ECR<br/><br/>
      <strong>#️⃣ TRENDING HASHTAGS:</strong><br/>
      #ECRLuxuryVillas #BeachfrontLiving #ChennaiRealEstate #RERAApproved #CMDAApproved #PremiumRealEstate` :
      selectVal === "plots" ?
      `<strong>🏷️ SEO KEYWORDS:</strong><br/>
      1. Tambaram gated community plots<br/>2. West Tambaram CMDA DTCP land plots<br/>3. Chennai residential plot layouts<br/>4. Plots for immediate construction Chennai<br/><br/>
      <strong>#️⃣ TRENDING HASHTAGS:</strong><br/>
      #TambaramPlots #ChennaiSuburbs #GatedCommunity #DTCPApproved #LandBankInvestment #BuildYourHome` :
      `<strong>🏷️ SEO KEYWORDS:</strong><br/>
      1. 3 BHK smart apartment OMR Sholinganallur<br/>2. Flat near IT corridor OMR Chennai<br/>3. Olympia residency palms Chennai flats<br/>4. Metro connected apartments OMR<br/><br/>
      <strong>#️⃣ TRENDING HASHTAGS:</strong><br/>
      #OMRApartments #SmartHomesChennai #ITCorridorFlats #MetroConnected #RealEstateChennai #ModernLiving`,
      
    "blog-articles": selectVal === "luxury-villas" ?
      `<strong>✍️ BLOG ARTICLE: The Rise of Shorefront Primary Residences in ECR</strong><br/>
      *Summary:* Post-pandemic, corporate founders are shifting secondary beach retreats into primary homes. East Coast Road offers high air quality index, excellent schools, and top-tier security layouts. Gated villas with home automation are yielding high rental appreciations...<br/><br/>
      <strong>💡 MARKETING TIPS:</strong><br/>
      - Run target Meta Ads specifically to profiles in Adyar, Besant Nagar, and IT park executive categories.<br/>
      - Send instant property PDF dossier via WhatsApp immediately after lead intake to double conversions.` :
      selectVal === "plots" ?
      `<strong>✍️ BLOG ARTICLE: Land Appreciation Catalysts in South Chennai Suburbs</strong><br/>
      *Summary:* Land bank accumulation outpaces traditional flat ROI. Gated layouts in West Tambaram offer RERA safety, DTCP roadside layouts, and are located right in the bypass appreciation corridors...<br/><br/>
      <strong>💡 MARKETING TIPS:</strong><br/>
      - Focus Meta Ad creative on DTCP approval stamps and gated entrance graphics.<br/>
      - Run regional email campaigns on weekends to target salaried engineers in nearby hubs.` :
      `<strong>✍️ BLOG ARTICLE: Smart Home Tech Integrations in Modern Apartment Ecosystems</strong><br/>
      *Summary:* Modern homebuyers prioritize modular kitchen specs, central fiber internet grids, and smart lock apps. Olympia palms residency in OMR is setting standards...<br/><br/>
      <strong>💡 MARKETING TIPS:</strong><br/>
      - Create short reel walk-throughs showcasing the smart control panels in the apartment.<br/>
      - Offer exclusive early-bird parking upgrades for referrals.`
  };

  // Render active tab content
  const activeTabBtn = document.querySelector(".marketing-tab-btn.active");
  const tabName = activeTabBtn ? activeTabBtn.innerText.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-') : "social-ads";
  renderActiveMktTab(tabName);
}

function switchMktTab(btn, tabName) {
  document.querySelectorAll(".marketing-tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderActiveMktTab(tabName);
}

function renderActiveMktTab(tabKey) {
  const pane = document.getElementById("mkt-result-pane");
  if (!pane) return;
  if (!window.currentMarketingCache) {
    pane.innerHTML = `Click "Build Marketing Suite" to run the generator.`;
    return;
  }
  pane.innerHTML = window.currentMarketingCache[tabKey] || "Content loading...";
}

// 14. ANALYTICS MODULE VIEW RENDERER
function renderAnalytics(workspace) {
  workspace.innerHTML = `
    <div class="view-content">
      <div>
        <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">Analytics Reports</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Lead conversions, micro-market pricing index, and financial yield ratios.</p>
      </div>

      <div class="glass-panel" style="padding:20px;">
        <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:15px;">Lead Conversion Funnel</h3>
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px;">
              <span>New Ingested Leads</span>
              <span>120</span>
            </div>
            <div style="height:10px; border-radius:5px; background:rgba(255,255,255,0.05); overflow:hidden;">
              <div style="width:100%; height:100%; background:var(--accent-primary);"></div>
            </div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px;">
              <span>Contact Established</span>
              <span>85 (70.8%)</span>
            </div>
            <div style="height:10px; border-radius:5px; background:rgba(255,255,255,0.05); overflow:hidden;">
              <div style="width:70.8%; height:100%; background:var(--accent-secondary);"></div>
            </div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px;">
              <span>Site Visits Completed</span>
              <span>42 (35.0%)</span>
            </div>
            <div style="height:10px; border-radius:5px; background:rgba(255,255,255,0.05); overflow:hidden;">
              <div style="width:35%; height:100%; background:var(--color-warning);"></div>
            </div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px;">
              <span>Deals Closed / Booked</span>
              <span>18 (15.0%)</span>
            </div>
            <div style="height:10px; border-radius:5px; background:rgba(255,255,255,0.05); overflow:hidden;">
              <div style="width:15%; height:100%; background:var(--color-success);"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 15. SETTINGS MODULE & AUDIT LOGS
function renderSettings(workspace) {
  const db = window.store;
  const logs = db.getState("auditLogs") || [];
  
  workspace.innerHTML = `
    <div class="view-content">
      <div>
        <h1 style="font-family: var(--font-display); font-weight: 700; font-size: 1.8rem; margin-bottom: 4px;">System Control & Settings</h1>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Integrate APIs, define roles, and view system-wide security audit logs.</p>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:20px;">
        <div class="glass-panel" style="padding:20px; display:flex; flex-direction:column; gap:12px;">
          <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:8px;">API Integrations</h3>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:6px;">Official WhatsApp Cloud API Key:</label>
            <input type="password" class="glass-input" style="width:100%;" value="••••••••••••••••••••••••••••"/>
          </div>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:6px;">Google Maps JavaScript API Key:</label>
            <input type="password" class="glass-input" style="width:100%;" value="••••••••••••••••••••••••••••"/>
          </div>
          <button class="glass-btn glass-btn-accent" style="align-self:flex-start; margin-top:10px;" onclick="saveSettingsKeys()">Save Configurations</button>
        </div>

        <div class="glass-panel" style="padding:20px; display:flex; flex-direction:column; gap:12px;">
          <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:8px;">Branch Administration</h3>
          <p style="font-size:0.85rem; color:var(--text-muted);">Manage multi-branch setups for your organization.</p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${db.getState("branches").map(b => `
              <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 0; border-bottom:1px solid rgba(255,255,255,0.05); font-size:0.85rem;">
                <span>🏢 ${b}</span>
                <span class="badge badge-success">Active</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- Security Audit logs -->
      <div class="glass-panel" style="padding:20px;">
        <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:15px; display:flex; align-items:center; gap:8px;">🛡️ Security Audit Logs</h3>
        <div style="max-height: 250px; overflow-y:auto; font-family:monospace; font-size:0.75rem; display:flex; flex-direction:column; gap:6px;">
          ${logs.map(l => `
            <div style="padding:6px; background:rgba(0,0,0,0.1); border-radius:4px; border-left:2px solid var(--accent-primary);">
              <span style="color:var(--text-muted); font-size:0.65rem;">[${l.timestamp}]</span> 
              <strong style="color:var(--accent-secondary);">${l.actor}</strong>: 
              <span>${l.action}</span> - 
              <span style="color:var(--text-muted);">${l.details}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function saveSettingsKeys() {
  alert("API Keys updated securely in cloud keychain.");
}

// ----------------- GLOBAL SEARCH & VOICE SEARCH ENGINE -----------------
function initGlobalSearch() {
  const searchInput = document.getElementById("global-search-input");
  if (!searchInput) return;
  
  searchInput.addEventListener("keypress", (ev) => {
    if (ev.key === "Enter") {
      executeGlobalSearch(searchInput.value);
    }
  });
}

function executeGlobalSearch(query) {
  if (!query.trim()) return;
  const db = window.store;
  db.addAuditLog(null, "Global Search", `Searched keyword: "${query}"`);
  
  const lower = query.toLowerCase();
  
  // Direct Customer Name Match lookup
  const leads = db.getState("leads") || [];
  const foundLead = leads.find(l => l.name.toLowerCase().includes(lower));
  if (foundLead) {
    navigateTo("crm");
    setTimeout(() => {
      viewLeadDetails(foundLead.id);
    }, 150);
    return;
  }
  
  // Simulated Voice/Filter command syntax:
  if (lower.includes("plots") || lower.includes("plot")) {
    navigateTo("properties");
    setTimeout(() => {
      const typeSel = document.getElementById("prop-filter-type");
      if (typeSel) {
        typeSel.value = "Plot";
        filterPropertiesGrid();
      }
    }, 100);
    return;
  }
  
  if (lower.includes("villas") || lower.includes("villa")) {
    navigateTo("properties");
    setTimeout(() => {
      const typeSel = document.getElementById("prop-filter-type");
      if (typeSel) {
        typeSel.value = "Villa";
        filterPropertiesGrid();
      }
    }, 100);
    return;
  }
  
  alert(`Global Search: No direct customer matching "${query}" found. Navigating to CRM.`);
  navigateTo("crm");
}

// Simulated/Web Speech API Voice Search
function initVoiceSearch() {
  const voiceBtn = document.getElementById("global-voice-search-btn");
  if (!voiceBtn) return;
  
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    
    recognition.onstart = () => {
      voiceBtn.classList.add("active");
    };
    
    recognition.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      const searchInput = document.getElementById("global-search-input");
      if (searchInput) {
        searchInput.value = speechToText;
      }
      executeGlobalSearch(speechToText);
    };
    
    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      voiceBtn.classList.remove("active");
      triggerSimulatedVoicePrompt();
    };
    
    recognition.onend = () => {
      voiceBtn.classList.remove("active");
    };
    
    voiceBtn.addEventListener("click", () => {
      recognition.start();
    });
  } else {
    // Fallback simulated input dialog
    voiceBtn.addEventListener("click", triggerSimulatedVoicePrompt);
  }
}

function triggerSimulatedVoicePrompt() {
  const query = prompt("🎙️ Simulated Voice Command (Mic Unavailable):\n\nType simulated speech command, for example:\n- 'Show DTCP plots under 50 Lakhs in Chennai'\n- 'Find luxury villas ECR'\n- 'Show lead Amit Sharma details'");
  if (query) {
    const searchInput = document.getElementById("global-search-input");
    if (searchInput) {
      searchInput.value = query;
    }
    executeGlobalSearch(query);
  }
}

// ----------------- PORTALS SWITCHER & ACCESS CONTROLLER -----------------
function initPortalSwitcher() {
  document.querySelectorAll(".portal-badge").forEach(badge => {
    badge.addEventListener("click", () => {
      const db = window.store;
      const targetPortal = badge.getAttribute("data-portal");
      
      document.querySelectorAll(".portal-badge").forEach(b => b.classList.remove("active"));
      badge.classList.add("active");
      
      db.setState("activePortal", targetPortal);
      
      // Update header User Profile info
      const uName = document.getElementById("topbar-user-name");
      const uRole = document.getElementById("topbar-user-role");
      const uAvatar = document.getElementById("topbar-user-avatar");
      
      db.addAuditLog(null, "Portal Shift", `Switched to portal perspective: [${targetPortal}]`);
      
      if (targetPortal === "sales") {
        document.getElementById("sidebar").style.display = "flex";
        uName.innerText = "Rajesh Kumar";
        uRole.innerText = "Senior Sales Consultant";
        uAvatar.innerText = "RK";
        navigateTo("dashboard");
      } else if (targetPortal === "admin") {
        document.getElementById("sidebar").style.display = "flex";
        uName.innerText = "Priya Sharma";
        uRole.innerText = "Super Admin / Partner";
        uAvatar.innerText = "PS";
        navigateTo("dashboard");
      } else if (targetPortal === "vendor") {
        // Render Vendor Portal (hides regular sidebar, takes over workspace)
        document.getElementById("sidebar").style.display = "none";
        renderVendorPortal();
      } else if (targetPortal === "customer") {
        // Render Customer Portal
        document.getElementById("sidebar").style.display = "none";
        renderCustomerPortal();
      }
    });
  });
}

// Vendor Portal Layout Render
function renderVendorPortal() {
  const db = window.store;
  const workspace = document.getElementById("workspace-view");
  
  workspace.innerHTML = `
    <div class="view-content">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--glass-border); padding-bottom:15px;">
        <div>
          <h1 style="font-family:var(--font-display); font-weight:700; font-size:1.8rem; margin-bottom:4px;">Vendor Inventory Upload & Commission Dashboard</h1>
          <p style="color:var(--text-muted); font-size:0.9rem;">Welcome, <strong>Rajesh Malhotra (Malhotra Realty & Co.)</strong></p>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="glass-btn glass-btn-accent" onclick="showVendorUploadPropertyModal()">+ Upload Inventory</button>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: 2fr 1fr; gap:20px;">
        <!-- Left: Uploaded Inventory -->
        <div class="glass-panel" style="padding:20px;">
          <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:15px;">My Active Listings</h3>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${db.getState("properties").filter(p => p.vendorId === "VND301").map(p => `
              <div class="glass-card" style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <span style="font-weight:600;">${p.name}</span>
                  <p style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">📍 ${p.location} | ₹ ${(p.price/100000).toFixed(0)} Lakhs</p>
                </div>
                <span class="badge badge-success">${p.status}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Right: Commission status -->
        <div class="glass-panel" style="padding:20px; display:flex; flex-direction:column; gap:12px;">
          <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem;">Commission Ledger</h3>
          <div style="text-align:center; padding:15px; background:rgba(255,255,255,0.02); border-radius:8px;">
            <span style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Pending Payouts</span>
            <span style="font-size:1.8rem; font-family:var(--font-display); font-weight:700; color:var(--color-warning);">₹ 1.20 Lakhs</span>
          </div>
          <div style="text-align:center; padding:15px; background:rgba(255,255,255,0.02); border-radius:8px;">
            <span style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Paid YTD</span>
            <span style="font-size:1.8rem; font-family:var(--font-display); font-weight:700; color:var(--color-success);">₹ 4.80 Lakhs</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function showVendorUploadPropertyModal() {
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;

  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Upload Partner Inventory Listing</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <form onsubmit="submitVendorUploadedPropertyForm(event)">
      <div class="modal-body" style="display:flex; flex-direction:column; gap:12px; max-height: 65vh; overflow-y: auto; padding: 15px;">
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Title / Name</label>
            <input type="text" class="glass-input" required id="vu-name" placeholder="e.g. Ocean Mist Premium Villas" style="width:100%;"/>
          </div>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Type</label>
            <select class="glass-input" id="vu-type" style="width:100%;">
              <option>Villa</option>
              <option>Plot</option>
              <option>Apartment</option>
              <option>Commercial</option>
            </select>
          </div>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Price (Lakhs)</label>
            <input type="number" class="glass-input" required id="vu-price" placeholder="e.g. 245" style="width:100%;"/>
          </div>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Location</label>
            <input type="text" class="glass-input" required id="vu-location" placeholder="e.g. ECR, Chennai" style="width:100%;"/>
          </div>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Area (Sq Ft / Square Yards)</label>
            <input type="text" class="glass-input" required id="vu-area" placeholder="e.g. 2400 sqft" style="width:100%;"/>
          </div>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Facing Orientation</label>
            <select class="glass-input" id="vu-facing" style="width:100%;">
              <option>East Facing</option>
              <option>North Facing</option>
              <option>West Facing</option>
              <option>South Facing</option>
            </select>
          </div>
        </div>

        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Media (Images / Video Upload)</label>
          <div style="display:flex; gap:8px;">
            <input type="text" class="glass-input" id="vu-media" placeholder="Enter Image/Video URL or select file" style="flex:1; font-size:0.8rem;"/>
            <button type="button" class="glass-btn" style="font-size:0.75rem;" onclick="triggerVendorLocalUploadSim()">📁 File</button>
          </div>
          <span style="font-size:0.65rem; color:var(--text-muted); display:block; margin-top:2px;">You can upload an image/video file or input a direct link. If it's a video, use .mp4 extensions.</span>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">RERA/CMDA Number</label>
            <input type="text" class="glass-input" id="vu-approval" placeholder="e.g. RERA/TN/01/2026" style="width:100%;"/>
          </div>
          <div>
            <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Negotiable</label>
            <select class="glass-input" id="vu-negotiable" style="width:100%;">
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
        </div>

        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Description / Highlights</label>
          <textarea class="glass-input" id="vu-desc" rows="3" placeholder="Premium plot layout right next to beach..." style="width:100%; font-family:var(--font-primary); font-size:0.85rem; resize:vertical;"></textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="glass-btn" onclick="closeGlobalModal()">Cancel</button>
        <button type="submit" class="glass-btn glass-btn-accent">🚀 Upload to Inventory</button>
      </div>
    </form>
  `;
  overlay.classList.add("active");
}

function triggerVendorLocalUploadSim() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*,video/*";
  input.onchange = e => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const mediaInput = document.getElementById("vu-media");
      if (mediaInput) {
        mediaInput.value = URL.createObjectURL(file);
        alert(`📁 Local media file "${file.name}" loaded successfully as preview!`);
      }
    }
  };
  input.click();
}

function submitVendorUploadedPropertyForm(ev) {
  ev.preventDefault();
  const db = window.store;
  const props = db.getState("properties") || [];
  
  const name = document.getElementById("vu-name").value;
  const type = document.getElementById("vu-type").value;
  const price = parseFloat(document.getElementById("vu-price").value) * 100000;
  const location = document.getElementById("vu-location").value;
  const area = document.getElementById("vu-area").value;
  const facing = document.getElementById("vu-facing").value;
  const mediaUrl = document.getElementById("vu-media").value;
  const approval = document.getElementById("vu-approval").value || "Pending";
  const negotiable = document.getElementById("vu-negotiable").value;
  const desc = document.getElementById("vu-desc").value || "No detailed description added.";
  
  const isVideo = mediaUrl.endsWith(".mp4") || mediaUrl.includes("video") || mediaUrl.startsWith("blob:") && mediaUrl.includes("video");
  
  const newProp = {
    id: "PRP" + (2000 + props.length + 1),
    name: name,
    owner: "Partner Broker (" + approval + ")",
    vendorId: "VND301",
    type: type,
    purpose: "Sale",
    location: location,
    lat: 12.83 + (Math.random() - 0.5) * 0.1,
    lng: 80.24 + (Math.random() - 0.5) * 0.1,
    price: price,
    area: area,
    facing: facing,
    negotiable: negotiable,
    approvals: { dtcp: true, cmda: true, rera: approval !== "Pending", patta: true, ec: true },
    amenities: ["Blacktop road", "Water connection"],
    landmarks: { schools: "St. John's ECR", hospitals: "Apollo ECR", transit: "VGP Bus Stop" },
    description: desc,
    status: "Available",
    media: {
      images: isVideo ? [] : [mediaUrl || "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=400"],
      videos: isVideo ? [mediaUrl] : [],
      virtualTour: "",
      brochure: "",
      floorPlan: ""
    }
  };
  
  props.push(newProp);
  db.setState("properties", props);
  db.addAuditLog("Rajesh Malhotra", "Vendor Property Uploaded", `Vendor uploaded listing [${newProp.id}] - [${newProp.name}] via Portal.`);
  
  closeGlobalModal();
  renderVendorPortal();
  alert(`✓ Listing "${name}" uploaded successfully!\n\nAdded to Malhotra Realty active catalog and shared with Admin.`);
}

// Customer Portal Layout Render
function renderCustomerPortal() {
  const db = window.store;
  const workspace = document.getElementById("workspace-view");
  
  workspace.innerHTML = `
    <div class="view-content">
      <div style="border-bottom:1px solid var(--glass-border); padding-bottom:15px;">
        <h1 style="font-family:var(--font-display); font-weight:700; font-size:1.8rem; margin-bottom:4px;">Customer Home Portal</h1>
        <p style="color:var(--text-muted); font-size:0.9rem;">Welcome, <strong>Amit Sharma</strong> | Client Reference ID: <code>LD1001</code></p>
      </div>

      <div style="display:grid; grid-template-columns: 1.5fr 1fr; gap:20px;">
        <!-- Left: Shared files and booking status -->
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="glass-panel" style="padding:20px;">
            <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:12px;">Booking & Deal Progression</h3>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <span>Enquiry Recieved (✅)</span>
              <span>→</span>
              <span>Site Visit Scheduled (✅)</span>
              <span>→</span>
              <span style="font-weight:bold; color:var(--accent-primary);">Price Negotiation (In Progress ⏳)</span>
              <span>→</span>
              <span style="opacity:0.4;">Sold (Pending)</span>
            </div>
          </div>

          <div class="glass-panel" style="padding:20px;">
            <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:15px;">Shared Layouts & Files</h3>
            <div style="display:flex; flex-direction:column; gap:10px;">
              ${db.getState("documents").filter(d => d.relatedId === "LD1001").map(d => `
                <div class="glass-card" style="display:flex; justify-content:space-between; align-items:center;">
                  <span>📄 ${d.name}</span>
                  <div style="display:flex; gap:6px;">
                    <span class="badge badge-success">${d.signature}</span>
                    <button class="glass-btn" style="padding: 4px 8px; font-size: 0.7rem;" onclick="openSigningPad('${d.id}')">E-Sign</button>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <!-- Right: Schedule & Consultant details -->
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="glass-panel" style="padding:20px; display:flex; flex-direction:column; gap:8px;">
            <h3 style="font-family:var(--font-display); font-weight:600; font-size:1.1rem; margin-bottom:8px;">My Real Estate Expert</h3>
            <div class="user-avatar" style="width:48px; height:48px; background:var(--accent-primary); font-size:1.2rem; font-weight:bold; align-self:center;">RK</div>
            <div style="text-align:center; margin-bottom:10px;">
              <span style="font-weight:600; display:block;">Rajesh Kumar</span>
              <span style="font-size:0.75rem; color:var(--text-muted);">Senior Sales Consultant</span>
            </div>
            <p style="font-size:0.8rem;">📞 +91 98765 11111</p>
            <p style="font-size:0.8rem;">✉️ rajesh.kumar@realestateos.in</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ----------------- LIGHT/DARK THEME TOGGLE -----------------
function initThemeToggle() {
  const toggle = document.getElementById("theme-toggle-btn");
  if (!toggle) return;
  
  toggle.addEventListener("click", () => {
    const db = window.store;
    const current = db.getState("theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", next);
    db.setState("theme", next);
    
    // Toggle icon
    toggle.innerHTML = next === "dark" ? "☀️" : "🌙";
  });
}

// ----------------- NOTIFICATIONS MANAGEMENT -----------------
function initNotifications() {
  const ntfBtn = document.getElementById("notifications-btn");
  if (!ntfBtn) return;
  
  ntfBtn.addEventListener("click", () => {
    const db = window.store;
    const ntfs = db.getState("notifications") || [];
    
    const overlay = document.getElementById("global-modal-overlay");
    const wrapper = document.getElementById("global-modal-wrapper");
    if (!overlay || !wrapper) return;
    
    wrapper.innerHTML = `
      <div class="modal-header">
        <h2 style="font-family: var(--font-display); font-weight: 700;">System Alerts Center</h2>
        <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
      </div>
      <div class="modal-body" style="gap:10px;">
        ${ntfs.map(n => `
          <div class="glass-card" style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <span class="badge ${n.type === 'WhatsApp' ? 'badge-success' : (n.type === 'Email' ? 'badge-info' : 'badge-warning')}" style="margin-bottom:4px; display:inline-block;">${n.type}</span>
              <p style="font-size:0.85rem; font-weight:500;">${n.message}</p>
            </div>
            <span style="font-size:0.7rem; color:var(--text-muted); white-space:nowrap;">${n.timestamp}</span>
          </div>
        `).join("")}
      </div>
    `;
    overlay.classList.add("active");
  });
}

// Global modal triggers for CRM Form & Appointments Creation
function showLeadFormModal() {
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Create CRM Enquiry Lead</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <form id="lead-form-modal-element" onsubmit="submitLeadForm(event)">
      <div class="modal-body" style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Customer Name</label>
          <input type="text" class="glass-input" required id="lf-name" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Contact 10-Digit Mobile (No Country Code)</label>
          <input type="text" class="glass-input" required id="lf-phone" placeholder="e.g. 9876543210" maxlength="10" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Email</label>
          <input type="email" class="glass-input" required id="lf-email" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Preferred Location</label>
          <input type="text" class="glass-input" required id="lf-location" placeholder="e.g. OMR, Chennai" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Budget (₹ INR)</label>
          <input type="number" class="glass-input" required id="lf-budget" placeholder="e.g. 8500000" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Layout Type</label>
          <select class="glass-input" id="lf-type" style="width:100%;">
            <option>3 BHK Apartment</option>
            <option>Villa</option>
            <option>Plot</option>
            <option>Commercial</option>
          </select>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Qualification Level (Priority)</label>
          <select class="glass-input" id="lf-priority" style="width:100%;">
            <option value="High">🔥 High Priority</option>
            <option value="Medium" selected>⚡ Medium Priority</option>
            <option value="Low">🍃 Low Priority</option>
          </select>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Status Stage</label>
          <select class="glass-input" id="lf-status" style="width:100%;">
            <option value="New" selected>New Ingest</option>
            <option value="Warm Lead">Warm Lead</option>
            <option value="Before Site Visit">Before Site Visit</option>
            <option value="After Site Visit">After Site Visit</option>
            <option value="Negotiation">Negotiation</option>
          </select>
        </div>
        <div style="grid-column: span 2;">
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Detailed Requirement</label>
          <textarea class="glass-input" id="lf-req" style="width:100%; height:50px;" placeholder="Describe special directions..."></textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="glass-btn" onclick="closeGlobalModal()">Cancel</button>
        <button type="submit" class="glass-btn glass-btn-accent">Ingest Lead</button>
      </div>
    </form>
  `;
  overlay.classList.add("active");
}

function submitLeadForm(ev) {
  ev.preventDefault();
  const db = window.store;
  const name = document.getElementById("lf-name").value;
  const phone = document.getElementById("lf-phone").value.trim();
  const email = document.getElementById("lf-email").value;
  const preferredLocation = document.getElementById("lf-location").value;
  const budget = parseInt(document.getElementById("lf-budget").value);
  const propertyType = document.getElementById("lf-type").value;
  const priority = document.getElementById("lf-priority").value;
  const status = document.getElementById("lf-status").value;
  const requirement = document.getElementById("lf-req").value;
  
  // Phone validation: exactly 10 digits
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length !== 10) {
    alert("Error: Phone number must be exactly 10 digits (no country code or symbols).");
    return;
  }
  
  const formattedPhone = "+91 " + phoneDigits;
  const leads = db.getState("leads");
  
  const newLead = {
    id: "LD" + (1000 + leads.length + 1),
    name,
    phone: formattedPhone,
    whatsapp: formattedPhone,
    email,
    preferredLocation,
    budget,
    propertyType,
    requirement,
    timeline: "Within 30 Days",
    source: "Manual Intake",
    assignedEmployee: "EMP01",
    status,
    priority,
    lastActivity: new Date().toISOString().replace('T', ' ').substring(0, 16),
    upcomingFollowUp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    notes: "",
    aiMetrics: {
      buyingProbability: priority === "High" ? 85 : (priority === "Medium" ? 60 : 40),
      interestLevel: priority === "High" ? "Hot" : (priority === "Medium" ? "Warm" : "Cold"),
      responseSpeed: "Fast",
      budgetMatch: 70,
      locationMatch: 70,
      engagementScore: priority === "High" ? 90 : 60
    },
    timelineHistory: [
      { date: new Date().toISOString().replace('T', ' ').substring(0, 16), actor: db.getState("activeUser").name, type: "system", title: "Lead Ingested Manually", desc: `Added directly under ${status} with qualification: [${priority}].` }
    ]
  };
  
  leads.push(newLead);
  db.setState("leads", leads);
  
  // Recalculate AI Score
  db.calculateLeadScore(newLead.id);
  
  // Automation trigger: Send welcome message & WhatsApp log
  db.addNotification("WhatsApp", `Hello ${name}, Thank you for contacting us. Our Real Estate Consultant will contact you shortly. Meanwhile you can explore our available properties. Regards, ${db.getState("activeBranch")} team.`);
  db.addAuditLog(null, "CRM Lead Creation", `Created new Lead: [${name}] under stage [${status}] with qualification [${priority}].`);
  
  closeGlobalModal();
  navigateTo("crm");
}

// ----------------- PROPERTY MANAGEMENT CREATION & EDIT MODALS -----------------
function showAddPropertyModal() {
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Add New Property Inventory</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <form onsubmit="submitAddPropertyForm(event)">
      <div class="modal-body" style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-height: 60vh; overflow-y: auto;">
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Name</label>
          <input type="text" class="glass-input" required id="pf-name" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Owner Name</label>
          <input type="text" class="glass-input" required id="pf-owner" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Location (e.g. ECR, Chennai)</label>
          <input type="text" class="glass-input" required id="pf-location" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Price (₹ INR)</label>
          <input type="number" class="glass-input" required id="pf-price" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Area (e.g. 2400 sqft)</label>
          <input type="text" class="glass-input" required id="pf-area" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Facing (e.g. East Facing)</label>
          <input type="text" class="glass-input" required id="pf-facing" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Latitude Coordinates</label>
          <input type="number" step="any" class="glass-input" required id="pf-lat" value="13.0827" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Longitude Coordinates</label>
          <input type="number" step="any" class="glass-input" required id="pf-lng" value="80.2707" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Type</label>
          <select class="glass-input" id="pf-type" style="width:100%;">
            <option>Villa</option>
            <option>Plot</option>
            <option>Apartment</option>
            <option>Commercial</option>
          </select>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Status</label>
          <select class="glass-input" id="pf-status" style="width:100%;">
            <option>Available</option>
            <option>Reserved</option>
            <option>Sold</option>
          </select>
        </div>
        <div style="grid-column: span 2;">
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Approvals Check</label>
          <div style="display:flex; gap:10px; font-size:0.8rem;">
            <label><input type="checkbox" id="pf-app-dtcp"/> DTCP</label>
            <label><input type="checkbox" id="pf-app-cmda"/> CMDA</label>
            <label><input type="checkbox" id="pf-app-rera"/> RERA</label>
            <label><input type="checkbox" id="pf-app-patta"/> Patta</label>
            <label><input type="checkbox" id="pf-app-ec"/> EC</label>
          </div>
        </div>
        <div style="grid-column: span 2;">
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Description</label>
          <textarea class="glass-input" id="pf-desc" style="width:100%; height:50px;"></textarea>
        </div>
        <div style="grid-column: span 2;">
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Images (Comma separated URLs)</label>
          <textarea class="glass-input" id="pf-images" placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg" style="width:100%; height:45px;"></textarea>
          <button type="button" class="glass-btn" style="padding:4px 8px; font-size:0.7rem; margin-top:5px; border-color:var(--accent-secondary);" onclick="triggerLocalMediaUpload('pf-images')">📁 Upload Local Images</button>
        </div>
        <div style="grid-column: span 2;">
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Videos (Comma separated URLs)</label>
          <textarea class="glass-input" id="pf-videos" placeholder="https://example.com/vid1.mp4" style="width:100%; height:45px;"></textarea>
          <button type="button" class="glass-btn" style="padding:4px 8px; font-size:0.7rem; margin-top:5px; border-color:var(--accent-secondary);" onclick="triggerLocalMediaUpload('pf-videos')">📁 Upload Local Videos</button>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="glass-btn" onclick="closeGlobalModal()">Cancel</button>
        <button type="submit" class="glass-btn glass-btn-accent">Add Property</button>
      </div>
    </form>
  `;
  overlay.classList.add("active");
}

function submitAddPropertyForm(ev) {
  ev.preventDefault();
  const db = window.store;
  const props = db.getState("properties") || [];
  
  const name = document.getElementById("pf-name").value;
  const owner = document.getElementById("pf-owner").value;
  const location = document.getElementById("pf-location").value;
  const price = parseInt(document.getElementById("pf-price").value);
  const area = document.getElementById("pf-area").value;
  const facing = document.getElementById("pf-facing").value;
  const lat = parseFloat(document.getElementById("pf-lat").value);
  const lng = parseFloat(document.getElementById("pf-lng").value);
  const type = document.getElementById("pf-type").value;
  const status = document.getElementById("pf-status").value;
  const desc = document.getElementById("pf-desc").value;
  
  const dtcp = document.getElementById("pf-app-dtcp").checked;
  const cmda = document.getElementById("pf-app-cmda").checked;
  const rera = document.getElementById("pf-app-rera").checked;
  const patta = document.getElementById("pf-app-patta").checked;
  const ec = document.getElementById("pf-app-ec").checked;
  
  const imagesRaw = document.getElementById("pf-images").value.trim();
  const images = imagesRaw ? imagesRaw.split(",").map(url => url.trim()) : [];
  
  const videosRaw = document.getElementById("pf-videos").value.trim();
  const videos = videosRaw ? videosRaw.split(",").map(url => url.trim()) : [];
  
  const newProp = {
    id: "PRP" + (2000 + props.length + 1),
    name,
    owner,
    vendorId: null,
    type,
    purpose: "Sale",
    location,
    lat,
    lng,
    price,
    area,
    facing,
    negotiable: "Yes",
    approvals: { dtcp, cmda, rera, patta, ec },
    amenities: ["Gated Security", "Water Connection", "EB Line"],
    landmarks: { schools: "Local Public School (2 km)", hospitals: "Branch Hospital (3 km)", transit: "Bus Station (500 m)" },
    description: desc,
    status,
    media: {
      images: images,
      videos: videos,
      virtualTour: "",
      brochure: "Brochure_PRP" + (props.length + 1) + ".pdf",
      floorPlan: "FloorPlan_PRP" + (props.length + 1) + ".pdf"
    }
  };
  
  props.push(newProp);
  db.setState("properties", props);
  db.addAuditLog(null, "Property Add", `Added new property: [${name}] to direct inventory.`);
  
  closeGlobalModal();
  navigateTo("properties");
}

function showEditPropertyMediaModal(propId) {
  const db = window.store;
  const p = db.getState("properties").find(x => x.id === propId);
  if (!p) return;
  
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  // Make sure media arrays exist
  if (!p.media) p.media = { images: [], videos: [], virtualTour: "", brochure: "", floorPlan: "" };
  if (!p.media.images) p.media.images = [];
  if (!p.media.videos) p.media.videos = [];
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Edit Media & Metadata: ${p.name}</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <div class="modal-body" style="max-height: 65vh; overflow-y: auto; display:flex; flex-direction:column; gap:16px;">
      
      <!-- Coordinate and specs section -->
      <div class="glass-card" style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div style="grid-column: span 2;"><h4 style="font-size:0.8rem; color:var(--accent-primary);">Specifications & Map Coordinates</h4></div>
        <div>
          <label style="font-size:0.7rem; color:var(--text-muted); display:block; margin-bottom:2px;">Latitude</label>
          <input type="number" step="any" class="glass-input" id="em-lat" value="${p.lat}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.7rem; color:var(--text-muted); display:block; margin-bottom:2px;">Longitude</label>
          <input type="number" step="any" class="glass-input" id="em-lng" value="${p.lng}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.7rem; color:var(--text-muted); display:block; margin-bottom:2px;">Price (₹)</label>
          <input type="number" class="glass-input" id="em-price" value="${p.price}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.7rem; color:var(--text-muted); display:block; margin-bottom:2px;">Location Text</label>
          <input type="text" class="glass-input" id="em-location" value="${p.location}" style="width:100%;"/>
        </div>
      </div>

      <!-- Images List -->
      <div class="glass-card">
        <h4 style="font-size:0.85rem; color:var(--text-muted); margin-bottom:8px;">Images Library</h4>
        <div id="em-images-list" style="display:flex; flex-direction:column; gap:6px; margin-bottom:10px;">
          ${p.media.images.map((img, idx) => `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span style="font-size:0.75rem; text-overflow:ellipsis; overflow:hidden; white-space:nowrap; flex:1;">📷 ${img}</span>
              <button class="glass-btn" style="padding:2px 6px; font-size:0.7rem; color:var(--color-danger); border-color:rgba(239,68,68,0.3);" onclick="deletePropertyMedia('${p.id}', 'images', ${idx})">Delete</button>
            </div>
          `).join("")}
          ${p.media.images.length === 0 ? `<div style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">No images uploaded</div>` : ""}
        </div>
        <div style="display:flex; gap:6px;">
          <input type="text" class="glass-input" id="em-add-image-url" placeholder="https://..." style="flex:1; padding:6px 12px; font-size:0.8rem;"/>
          <button class="glass-btn glass-btn-accent" style="padding:6px 12px; font-size:0.75rem;" onclick="addPropertyMedia('${p.id}', 'images')">Add Image</button>
        </div>
      </div>

      <!-- Videos List -->
      <div class="glass-card">
        <h4 style="font-size:0.85rem; color:var(--text-muted); margin-bottom:8px;">Videos Library</h4>
        <div id="em-videos-list" style="display:flex; flex-direction:column; gap:6px; margin-bottom:10px;">
          ${p.media.videos.map((vid, idx) => `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span style="font-size:0.75rem; text-overflow:ellipsis; overflow:hidden; white-space:nowrap; flex:1;">🎥 ${vid}</span>
              <button class="glass-btn" style="padding:2px 6px; font-size:0.7rem; color:var(--color-danger); border-color:rgba(239,68,68,0.3);" onclick="deletePropertyMedia('${p.id}', 'videos', ${idx})">Delete</button>
            </div>
          `).join("")}
          ${p.media.videos.length === 0 ? `<div style="font-size:0.75rem; color:var(--text-muted); font-style:italic;">No videos uploaded</div>` : ""}
        </div>
        <div style="display:flex; gap:6px;">
          <input type="text" class="glass-input" id="em-add-video-url" placeholder="https://..." style="flex:1; padding:6px 12px; font-size:0.8rem;"/>
          <button class="glass-btn glass-btn-accent" style="padding:6px 12px; font-size:0.75rem;" onclick="addPropertyMedia('${p.id}', 'videos')">Add Video</button>
        </div>
      </div>

    </div>
    <div class="modal-footer">
      <button class="glass-btn" onclick="closeGlobalModal()">Close</button>
      <button class="glass-btn glass-btn-accent" onclick="savePropertyMetadata('${p.id}')">Save Metadata Changes</button>
    </div>
  `;
  overlay.classList.add("active");
}

function addPropertyMedia(propId, type) {
  const db = window.store;
  const props = db.getState("properties");
  const p = props.find(x => x.id === propId);
  if (!p) return;
  
  const inputId = type === "images" ? "em-add-image-url" : "em-add-video-url";
  const url = document.getElementById(inputId).value.trim();
  if (!url) return;
  
  if (!p.media[type]) p.media[type] = [];
  p.media[type].push(url);
  db.setState("properties", props);
  db.addAuditLog(null, "Media Upload", `Added ${type === 'images' ? 'image' : 'video'} URL to property [${propId}].`);
  
  // Refresh modal
  showEditPropertyMediaModal(propId);
}

function deletePropertyMedia(propId, type, index) {
  const db = window.store;
  const props = db.getState("properties");
  const p = props.find(x => x.id === propId);
  if (!p || !p.media[type]) return;
  
  const removedUrl = p.media[type].splice(index, 1);
  db.setState("properties", props);
  db.addAuditLog(null, "Media Delete", `Removed media asset from property [${propId}].`);
  
  // Refresh modal
  showEditPropertyMediaModal(propId);
}

function savePropertyMetadata(propId) {
  const db = window.store;
  const props = db.getState("properties");
  const p = props.find(x => x.id === propId);
  if (!p) return;
  
  p.lat = parseFloat(document.getElementById("em-lat").value);
  p.lng = parseFloat(document.getElementById("em-lng").value);
  p.price = parseInt(document.getElementById("em-price").value);
  p.location = document.getElementById("em-location").value.trim();
  
  db.setState("properties", props);
  db.addAuditLog(null, "Property Update", `Updated geolocation and metadata for property [${propId}].`);
  
  closeGlobalModal();
  navigateTo("properties");
}

// ----------------- SIMULATE INCOMING LEADS ENGINE -----------------
function simulateIncomingLead(type) {
  const db = window.store;
  const leads = db.getState("leads") || [];
  
  let name, phone, preferredLocation, budget, propertyType, requirement, source, priority, aiScore;
  if (type === 'call') {
    name = "Balaji Swaminathan";
    phone = "9840512345";
    preferredLocation = "OMR, Chennai";
    budget = 6500000;
    propertyType = "3 BHK Apartment";
    requirement = "Called regarding newspaper listing. Needs a layout with DTCP approval.";
    source = "Call Logs";
    priority = "High";
    aiScore = 85;
  } else if (type === 'website') {
    name = "Harini Krishnan";
    phone = "9444098765";
    preferredLocation = "Tambaram, Chennai";
    budget = 4000000;
    propertyType = "Plot";
    requirement = "Submitted details on contact form. Looking for gate access and 30ft road width.";
    source = "Website Form";
    priority = "Medium";
    aiScore = 70;
  } else {
    name = "Deepak Raja (AI Scraped)";
    phone = "9789054321";
    preferredLocation = "ECR, Chennai";
    budget = 28000000;
    propertyType = "Villa";
    requirement = "AI detected public post asking for beachfront plots or ready construction villas.";
    source = "AI Scraper";
    priority = "High";
    aiScore = 90;
  }
  
  // 1. Confirm dialog showing the fake/mock details first
  const confirmMsg = `📥 Incoming Lead Details Detected (${source}):\n\n` +
    `- Name: ${name}\n` +
    `- Phone: +91 ${phone}\n` +
    `- Preferred Location: ${preferredLocation}\n` +
    `- Budget: ₹ ${(budget/100000).toFixed(0)} Lakhs\n` +
    `- Property Type: ${propertyType}\n` +
    `- Requirement: ${requirement}\n` +
    `- Priority Stage: ${priority}\n` +
    `- AI Match Score: ${aiScore}%\n\n` +
    `Click OK to verify and ingest this client into the 'New Leads' pipeline stage.`;
    
  if (!confirm(confirmMsg)) {
    return; // user clicked Cancel
  }
  
  const formattedPhone = "+91 " + phone;
  const newLead = {
    id: "LD" + (1000 + leads.length + 1),
    name,
    phone: formattedPhone,
    whatsapp: formattedPhone,
    email: name.toLowerCase().replace(/[^a-z]/g, '') + "@gmail.com",
    preferredLocation,
    budget,
    propertyType,
    requirement,
    timeline: "Immediate",
    source,
    assignedEmployee: "EMP01",
    status: "New",
    priority,
    lastActivity: new Date().toISOString().replace('T', ' ').substring(0, 16),
    upcomingFollowUp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    notes: "Automated ingestion simulation.",
    aiMetrics: {
      buyingProbability: aiScore,
      interestLevel: aiScore >= 80 ? "Hot" : "Warm",
      responseSpeed: "Instant",
      budgetMatch: aiScore,
      locationMatch: 90,
      engagementScore: aiScore
    },
    timelineHistory: [
      { date: new Date().toISOString().replace('T', ' ').substring(0, 16), actor: "System AI", type: "system", title: "Ingested via " + source, desc: `Simulated lead created with priority: [${priority}].` }
    ]
  };
  
  leads.push(newLead);
  db.setState("leads", leads);
  db.calculateLeadScore(newLead.id);
  
  // Instant WhatsApp message triggers
  db.addNotification("WhatsApp", `Hello ${name}, Thank you for contacting us. Our Real Estate Consultant will contact you shortly. Meanwhile you can explore our available properties. Regards, ${db.getState("activeBranch")} team.`);
  db.addAuditLog("System Ingest", "Lead Ingested", `Simulated incoming lead [${name}] from source [${source}] successfully added.`);
  
  alert(`Simulation Ingest Successful!\n\nLead Name: ${name}\nIngest Source: ${source}\nPriority: ${priority}\nWhatsApp Welcome Auto-sent.`);
  navigateTo("crm");
}

// ----------------- DYNAMIC STATUS-BASED WHATSAPP GREETINGS -----------------
function sendWhatsAppGreetingByStatus(leadId) {
  const db = window.store;
  const lead = db.getState("leads").find(l => l.id === leadId);
  if (!lead) return;
  
  let msg = "";
  const status = lead.status;
  const preferredLoc = lead.preferredLocation || "Chennai";
  const budgetVal = "₹ " + (lead.budget/100000).toFixed(0) + " Lakhs";
  
  switch(status) {
    case "New":
      msg = `Hello ${lead.name}, Thank you for your inquiry. Our Real Estate Consultant will contact you shortly. Meanwhile you can explore our available properties at ${preferredLoc}. Regards, ${db.getState("activeBranch")} team.`;
      break;
    case "Warm Lead":
      msg = `Hello ${lead.name}, We have shortlisted some premium lands in ${preferredLoc} matching your budget of ${budgetVal}. Let us know when you'd like to schedule a call.`;
      break;
    case "Before Site Visit":
      msg = `Hello ${lead.name}, This is a reminder for your upcoming site visit to the property at ${preferredLoc} scheduled for tomorrow with our executive. Route coordinates: https://maps.google.com/?q=${preferredLoc}`;
      break;
    case "After Site Visit":
      msg = `Hello ${lead.name}, Hope you liked the property site visit today. We have uploaded the CMDA/DTCP legal approvals and brochure PDF to your customer drive. Let us know if you want to proceed.`;
      break;
    case "Negotiation":
      msg = `Hello ${lead.name}, Following up on our negotiation session. We are pleased to offer a custom payment structure on installments for the plot. Let's close this!`;
      break;
    case "Booking":
      msg = `Hello ${lead.name}, Congratulations on booking your home! Booking advance receipt and e-sign contracts are compiled.`;
      break;
    default:
      msg = `Hello ${lead.name}, Thank you for purchasing with us. Welcome to your new property!`;
  }
  
  // Add to history
  lead.timelineHistory.unshift({
    date: new Date().toISOString().replace('T', ' ').substring(0, 16),
    actor: db.getState("activeUser").name,
    type: "whatsapp",
    title: `Auto WhatsApp Greeting Sent (${status})`,
    desc: `Dispatched: "${msg}"`
  });
  
  db.setState("leads", db.getState("leads"));
  db.addNotification("WhatsApp", `Auto-dispatched ${status} greeting to ${lead.name}.`);
  db.addAuditLog(null, "WhatsApp Auto-Greeting", `Sent status-specific WhatsApp greeting for status [${status}] to Lead [${lead.id}].`);
  
  alert(`WhatsApp API Dispatched!\n\nTo: ${lead.phone}\nMessage:\n"${msg}"`);
}

// ----------------- PROPERTY MANAGEMENT DIRECT IN-CARD EDIT MODAL -----------------
function showEditPropertyFullModal(propId) {
  const db = window.store;
  const p = db.getState("properties").find(x => x.id === propId);
  if (!p) return;
  
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  const imagesCsv = p.media && p.media.images ? p.media.images.join(", ") : "";
  const videosCsv = p.media && p.media.videos ? p.media.videos.join(", ") : "";
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Edit Property: ${p.name}</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <form onsubmit="submitEditPropertyFullForm(event, '${p.id}')">
      <div class="modal-body" style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-height: 60vh; overflow-y: auto;">
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Name</label>
          <input type="text" class="glass-input" required id="pef-name" value="${p.name}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Owner Name</label>
          <input type="text" class="glass-input" required id="pef-owner" value="${p.owner}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Location</label>
          <input type="text" class="glass-input" required id="pef-location" value="${p.location}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Price (₹)</label>
          <input type="number" class="glass-input" required id="pef-price" value="${p.price}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Area (e.g. 2400 sqft)</label>
          <input type="text" class="glass-input" required id="pef-area" value="${p.area}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Facing</label>
          <input type="text" class="glass-input" required id="pef-facing" value="${p.facing}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Latitude</label>
          <input type="number" step="any" class="glass-input" required id="pef-lat" value="${p.lat}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Longitude</label>
          <input type="number" step="any" class="glass-input" required id="pef-lng" value="${p.lng}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Type</label>
          <select class="glass-input" id="pef-type" style="width:100%;">
            <option ${p.type === 'Villa' ? 'selected' : ''}>Villa</option>
            <option ${p.type === 'Plot' ? 'selected' : ''}>Plot</option>
            <option ${p.type.includes('Apartment') ? 'selected' : ''}>3 BHK Apartment</option>
            <option ${p.type === 'Commercial' ? 'selected' : ''}>Commercial</option>
          </select>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Status</label>
          <select class="glass-input" id="pef-status" style="width:100%;">
            <option ${p.status === 'Available' ? 'selected' : ''}>Available</option>
            <option ${p.status === 'Reserved' ? 'selected' : ''}>Reserved</option>
            <option ${p.status === 'Sold' ? 'selected' : ''}>Sold</option>
          </select>
        </div>
        <div style="grid-column: span 2;">
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Approvals Check</label>
          <div style="display:flex; gap:10px; font-size:0.8rem;">
            <label><input type="checkbox" id="pef-app-dtcp" ${p.approvals.dtcp ? 'checked' : ''}/> DTCP</label>
            <label><input type="checkbox" id="pef-app-cmda" ${p.approvals.cmda ? 'checked' : ''}/> CMDA</label>
            <label><input type="checkbox" id="pef-app-rera" ${p.approvals.rera ? 'checked' : ''}/> RERA</label>
            <label><input type="checkbox" id="pef-app-patta" ${p.approvals.patta ? 'checked' : ''}/> Patta</label>
            <label><input type="checkbox" id="pef-app-ec" ${p.approvals.ec ? 'checked' : ''}/> EC</label>
          </div>
        </div>
        <div style="grid-column: span 2;">
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Images (Comma separated URLs)</label>
          <textarea class="glass-input" id="pef-images" style="width:100%; height:45px;" placeholder="url1, url2">${imagesCsv}</textarea>
          <button type="button" class="glass-btn" style="padding:4px 8px; font-size:0.7rem; margin-top:5px; border-color:var(--accent-secondary);" onclick="triggerLocalMediaUpload('pef-images')">📁 Upload Local Images</button>
        </div>
        <div style="grid-column: span 2;">
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Videos (Comma separated URLs)</label>
          <textarea class="glass-input" id="pef-videos" style="width:100%; height:45px;" placeholder="url1, url2">${videosCsv}</textarea>
          <button type="button" class="glass-btn" style="padding:4px 8px; font-size:0.7rem; margin-top:5px; border-color:var(--accent-secondary);" onclick="triggerLocalMediaUpload('pef-videos')">📁 Upload Local Videos</button>
        </div>
        <div style="grid-column: span 2;">
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Description</label>
          <textarea class="glass-input" id="pef-desc" style="width:100%; height:50px;">${p.description}</textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="glass-btn" onclick="closeGlobalModal()">Cancel</button>
        <button type="submit" class="glass-btn glass-btn-accent">Save Changes</button>
      </div>
    </form>
  `;
  overlay.classList.add("active");
}

function submitEditPropertyFullForm(ev, propId) {
  ev.preventDefault();
  const db = window.store;
  const props = db.getState("properties");
  const p = props.find(x => x.id === propId);
  if (!p) return;
  
  p.name = document.getElementById("pef-name").value;
  p.owner = document.getElementById("pef-owner").value;
  p.location = document.getElementById("pef-location").value;
  p.price = parseInt(document.getElementById("pef-price").value);
  p.area = document.getElementById("pef-area").value;
  p.facing = document.getElementById("pef-facing").value;
  p.lat = parseFloat(document.getElementById("pef-lat").value);
  p.lng = parseFloat(document.getElementById("pef-lng").value);
  p.type = document.getElementById("pef-type").value;
  p.status = document.getElementById("pef-status").value;
  p.description = document.getElementById("pef-desc").value;
  
  p.approvals.dtcp = document.getElementById("pef-app-dtcp").checked;
  p.approvals.cmda = document.getElementById("pef-app-cmda").checked;
  p.approvals.rera = document.getElementById("pef-app-rera").checked;
  p.approvals.patta = document.getElementById("pef-app-patta").checked;
  p.approvals.ec = document.getElementById("pef-app-ec").checked;
  
  const imagesRaw = document.getElementById("pef-images").value.trim();
  p.media.images = imagesRaw ? imagesRaw.split(",").map(url => url.trim()) : [];
  
  const videosRaw = document.getElementById("pef-videos").value.trim();
  p.media.videos = videosRaw ? videosRaw.split(",").map(url => url.trim()) : [];
  
  db.setState("properties", props);
  db.addAuditLog(null, "Property Update", `Full edit saved for property [${propId}].`);
  
  closeGlobalModal();
  navigateTo("properties");
}

// ----------------- VENDOR ADD / EDIT / DELETE CONTROLS -----------------
function showAddVendorModal() {
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Add Partner Broker / Vendor</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <form onsubmit="submitAddVendorForm(event)">
      <div class="modal-body" style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Broker Name</label>
          <input type="text" class="glass-input" required id="vf-name" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Company Name</label>
          <input type="text" class="glass-input" required id="vf-company" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Mobile (No country code, 10 digits)</label>
          <input type="text" class="glass-input" required id="vf-phone" maxlength="10" placeholder="9876543210" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Email</label>
          <input type="email" class="glass-input" required id="vf-email" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Areas Covered (Comma separated)</label>
          <input type="text" class="glass-input" required id="vf-areas" placeholder="e.g. OMR, ECR, Tambaram" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Commission Rate (%)</label>
          <input type="number" step="0.1" class="glass-input" required id="vf-commission" value="2.0" style="width:100%;"/>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="glass-btn" onclick="closeGlobalModal()">Cancel</button>
        <button type="submit" class="glass-btn glass-btn-accent">Add Broker</button>
      </div>
    </form>
  `;
  overlay.classList.add("active");
}

function submitAddVendorForm(ev) {
  ev.preventDefault();
  const db = window.store;
  const vendors = db.getState("vendors") || [];
  
  const name = document.getElementById("vf-name").value;
  const company = document.getElementById("vf-company").value;
  const phone = document.getElementById("vf-phone").value.trim();
  const email = document.getElementById("vf-email").value;
  const areas = document.getElementById("vf-areas").value;
  const commission = parseFloat(document.getElementById("vf-commission").value);
  
  if (phone.replace(/\D/g, '').length !== 10) {
    alert("Error: Vendor phone must be exactly 10 digits.");
    return;
  }
  
  const newVendor = {
    id: "VND" + (300 + vendors.length + 1),
    name,
    company,
    phone: "+91 " + phone,
    email,
    areasCovered: areas,
    propertyTypes: ["Plot", "Villa", "Apartment"],
    commissionRate: commission,
    verified: true,
    rating: 5.0,
    inventoryCount: 0,
    activeRequests: 0,
    documents: []
  };
  
  vendors.push(newVendor);
  db.setState("vendors", vendors);
  db.addAuditLog(null, "Vendor Add", `Registered new broker: [${name}] from [${company}].`);
  
  closeGlobalModal();
  navigateTo("vendors");
}

function showEditVendorModal(vendorId) {
  const db = window.store;
  const v = db.getState("vendors").find(x => x.id === vendorId);
  if (!v) return;
  
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  const cleanPhone = v.phone.replace("+91 ", "").trim();
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Edit Broker: ${v.name}</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <form onsubmit="submitEditVendorForm(event, '${v.id}')">
      <div class="modal-body" style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Broker Name</label>
          <input type="text" class="glass-input" required id="vef-name" value="${v.name}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Company Name</label>
          <input type="text" class="glass-input" required id="vef-company" value="${v.company}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Mobile</label>
          <input type="text" class="glass-input" required id="vef-phone" maxlength="10" value="${cleanPhone}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Email</label>
          <input type="email" class="glass-input" required id="vef-email" value="${v.email}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Areas Covered</label>
          <input type="text" class="glass-input" required id="vef-areas" value="${v.areasCovered}" style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Commission Rate (%)</label>
          <input type="number" step="0.1" class="glass-input" required id="vef-commission" value="${v.commissionRate}" style="width:100%;"/>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="glass-btn" onclick="closeGlobalModal()">Cancel</button>
        <button type="submit" class="glass-btn glass-btn-accent">Save Changes</button>
      </div>
    </form>
  `;
  overlay.classList.add("active");
}

function submitEditVendorForm(ev, vendorId) {
  ev.preventDefault();
  const db = window.store;
  const vendors = db.getState("vendors");
  const v = vendors.find(x => x.id === vendorId);
  if (!v) return;
  
  const phone = document.getElementById("vef-phone").value.trim();
  if (phone.replace(/\D/g, '').length !== 10) {
    alert("Error: Vendor phone must be exactly 10 digits.");
    return;
  }
  
  v.name = document.getElementById("vef-name").value;
  v.company = document.getElementById("vef-company").value;
  v.phone = "+91 " + phone;
  v.email = document.getElementById("vef-email").value;
  v.areasCovered = document.getElementById("vef-areas").value;
  v.commissionRate = parseFloat(document.getElementById("vef-commission").value);
  
  db.setState("vendors", vendors);
  db.addAuditLog(null, "Vendor Edit", `Updated broker profile details for [${v.name}].`);
  
  closeGlobalModal();
  navigateTo("vendors");
}

function deleteVendor(vendorId) {
  if (!confirm("Are you sure you want to remove this broker from your network?")) return;
  const db = window.store;
  const vendors = db.getState("vendors") || [];
  const updated = vendors.filter(x => x.id !== vendorId);
  
  db.setState("vendors", updated);
  db.addAuditLog(null, "Vendor Delete", `Removed broker [${vendorId}] from network database.`);
  navigateTo("vendors");
}

// Simulated Media Upload via Blob creator
function triggerLocalMediaUpload(targetId) {
  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*,video/*";
  
  fileInput.onchange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      const targetArea = document.getElementById(targetId);
      if (targetArea) {
        const currentVal = targetArea.value.trim();
        targetArea.value = currentVal ? currentVal + ", " + objectUrl : objectUrl;
        
        // Push a browser alert as visual confirmation
        alert(`📁 Simulated Upload Complete!\n\nFile Name: ${file.name}\nSize: ${(file.size/1024).toFixed(1)} KB\nType: ${file.type}\n\nLocal Blob URL appended: ${objectUrl}`);
      }
    }
  };
  
  fileInput.click();
}

// ----------------- VENDOR BROADCAST SEARCH & CRUD CONTROLS -----------------
function searchAndCreateBroadcast() {
  const inp = document.getElementById("vendor-broadcast-search");
  if (!inp || !inp.value.trim()) {
    alert("Please enter a CRM client name to create a broadcast card.");
    return;
  }
  
  const query = inp.value.trim().toLowerCase();
  const db = window.store;
  const leads = db.getState("leads") || [];
  const lead = leads.find(l => l.name.toLowerCase().includes(query));
  
  if (!lead) {
    alert(`No client matching "${inp.value}" found in your CRM leads database.`);
    return;
  }
  
  const broadcasts = db.getState("vendorBroadcasts") || [];
  const exists = broadcasts.find(b => b.leadId === lead.id);
  if (exists) {
    alert(`Broadcast Inquiry card already exists for client ${lead.name} (Broadcast ID: ${exists.id}). You can click "Send Broadcast" on the card to dispatch messages.`);
    return;
  }
  
  const newBrd = {
    id: "BRD" + Date.now(),
    leadId: lead.id,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    details: { preferredLocation: lead.preferredLocation, budget: lead.budget, propertyType: lead.propertyType },
    recipientsCount: db.getState("vendors").filter(v => v.verified).length,
    responses: []
  };
  
  broadcasts.unshift(newBrd);
  db.setState("vendorBroadcasts", broadcasts);
  db.addAuditLog(null, "Vendor Broadcast Ingest", `Created broadcast inquiry card for client [${lead.name}] via search bar.`);
  
  inp.value = "";
  navigateTo("vendors");
}

function showAddBroadcastModal() {
  const db = window.store;
  const leads = db.getState("leads") || [];
  const activeLeads = leads.filter(l => l.status !== "Sold" && l.status !== "Lost");
  
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Create Broadcast Inquiry Card</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <form onsubmit="submitAddBroadcastForm(event)">
      <div class="modal-body" style="display:flex; flex-direction:column; gap:12px;">
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Select CRM Client</label>
          <select class="glass-input" id="abf-lead" style="width:100%;">
            ${activeLeads.map(l => `<option value="${l.id}">${l.name} (${l.propertyType} - ${l.preferredLocation})</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="glass-btn" onclick="closeGlobalModal()">Cancel</button>
        <button type="submit" class="glass-btn glass-btn-accent">Add Broadcast Card</button>
      </div>
    </form>
  `;
  overlay.classList.add("active");
}

function submitAddBroadcastForm(ev) {
  ev.preventDefault();
  const db = window.store;
  const leadId = document.getElementById("abf-lead").value;
  const lead = db.getState("leads").find(l => l.id === leadId);
  if (!lead) return;
  
  const broadcasts = db.getState("vendorBroadcasts") || [];
  const exists = broadcasts.find(b => b.leadId === lead.id);
  if (exists) {
    alert("A broadcast inquiry card already exists for this client.");
    return;
  }
  
  const newBrd = {
    id: "BRD" + Date.now(),
    leadId: lead.id,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
    details: { preferredLocation: lead.preferredLocation, budget: lead.budget, propertyType: lead.propertyType },
    recipientsCount: db.getState("vendors").filter(v => v.verified).length,
    responses: []
  };
  
  broadcasts.unshift(newBrd);
  db.setState("vendorBroadcasts", broadcasts);
  db.addAuditLog(null, "Vendor Broadcast Add", `Created broadcast inquiry card manually for client [${lead.name}].`);
  
  closeGlobalModal();
  navigateTo("vendors");
}

function deleteBroadcast(brdId) {
  if (!confirm("Are you sure you want to remove this broadcast card?")) return;
  const db = window.store;
  const broadcasts = db.getState("vendorBroadcasts") || [];
  const updated = broadcasts.filter(b => b.id !== brdId);
  db.setState("vendorBroadcasts", updated);
  db.addAuditLog(null, "Broadcast Delete", `Deleted broadcast card [${brdId}] from network listing.`);
  navigateTo("vendors");
}

function addBroadcastAndGoToVendors(leadId) {
  const db = window.store;
  const lead = db.getState("leads").find(l => l.id === leadId);
  if (!lead) return;
  
  // Prompt user for confirmation before redirecting
  if (!confirm(`Prepare Broker Network Broadcast for client: ${lead.name}?\n\nClick OK to add requirements to the Buyer Requirements directory and redirect to the Vendor Network page.`)) {
    return;
  }
  
  const broadcasts = db.getState("vendorBroadcasts") || [];
  const exists = broadcasts.find(b => b.leadId === lead.id);
  
  if (!exists) {
    const newBrd = {
      id: "BRD" + Date.now(),
      leadId: lead.id,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      details: { preferredLocation: lead.preferredLocation, budget: lead.budget, propertyType: lead.propertyType },
      recipientsCount: db.getState("vendors").filter(v => v.verified).length,
      responses: []
    };
    broadcasts.unshift(newBrd);
    db.setState("vendorBroadcasts", broadcasts);
    db.addAuditLog(null, "Vendor Broadcast Ingest", `Created broadcast inquiry card for client [${lead.name}] from CRM dossier.`);
  }
  
  closeGlobalModal();
  navigateTo("vendors");
}

// Bind to window for ES module scoping safety
window.deleteBroadcast = deleteBroadcast;
window.searchAndCreateBroadcast = searchAndCreateBroadcast;
window.showAddBroadcastModal = showAddBroadcastModal;
window.submitAddBroadcastForm = submitAddBroadcastForm;
window.triggerLocalMediaUpload = triggerLocalMediaUpload;
window.addBroadcastAndGoToVendors = addBroadcastAndGoToVendors;
window.viewPropertyMediaViewer = viewPropertyMediaViewer;
window.uploadDummyDocumentModal = uploadDummyDocumentModal;
window.submitUploadedDocumentForm = submitUploadedDocumentForm;
window.autoPopulateDocName = autoPopulateDocName;
window.triggerPartnerMediaUploadSim = triggerPartnerMediaUploadSim;
window.submitPartnerUploadMatch = submitPartnerUploadMatch;
window.deletePartnerSubmission = deletePartnerSubmission;
window.editPartnerSubmission = editPartnerSubmission;
window.submitEditPartnerSubmissionForm = submitEditPartnerSubmissionForm;
window.viewPartnerResponseMedia = viewPartnerResponseMedia;
window.showVendorUploadPropertyModal = showVendorUploadPropertyModal;
window.triggerVendorLocalUploadSim = triggerVendorLocalUploadSim;
window.submitVendorUploadedPropertyForm = submitVendorUploadedPropertyForm;

// Clickable media viewer popup overlay
function viewPropertyMediaViewer(propId, activeType) {
  const db = window.store;
  const p = db.getState("properties").find(x => x.id === propId);
  if (!p) return;
  
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  const images = p.media && p.media.images ? p.media.images : [];
  const videos = p.media && p.media.videos ? p.media.videos : [];
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">🎥 Media Gallery: ${p.name}</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <div class="modal-body" style="display:flex; flex-direction:column; gap:15px; max-height:70vh; overflow-y:auto;">
      ${activeType === 'images' && images.length > 0 ? `
        <h4 style="font-size:0.9rem; color:var(--accent-primary);">Images (${images.length})</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
          ${images.map(img => `
            <a href="${img}" target="_blank" title="Click to view full screen">
              <img src="${img}" style="width:100%; border-radius:8px; object-fit:cover; height:180px; border: 1px solid rgba(255,255,255,0.1);"/>
            </a>
          `).join("")}
        </div>
      ` : ''}
      
      ${activeType === 'videos' && videos.length > 0 ? `
        <h4 style="font-size:0.9rem; color:var(--accent-primary);">Videos (${videos.length})</h4>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${videos.map(vid => `
            <video src="${vid}" controls style="width:100%; border-radius:8px; max-height:300px; border: 1px solid rgba(255,255,255,0.1);"></video>
          `).join("")}
        </div>
      ` : ''}
    </div>
    <div class="modal-footer">
      <button class="glass-btn glass-btn-accent" onclick="closeGlobalModal()">Close Gallery</button>
    </div>
  `;
  overlay.classList.add("active");
}

// Simulated Partner Media Selector (Local Upload Simulation)
function triggerPartnerMediaUploadSim() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*,video/*";
  input.onchange = e => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const mediaInput = document.getElementById("pu-prop-media");
      if (mediaInput) {
        mediaInput.value = URL.createObjectURL(file);
        alert(`📁 File "${file.name}" loaded successfully as partner response attachment!`);
      }
    }
  };
  input.click();
}

// Partner Property Match Upload Form Submission
function submitPartnerUploadMatch(ev) {
  ev.preventDefault();
  const db = window.store;
  const broadcasts = db.getState("vendorBroadcasts") || [];
  
  const brdId = document.getElementById("pu-broadcast-id").value;
  const vendorId = document.getElementById("pu-vendor-id").value;
  const name = document.getElementById("pu-prop-name").value;
  const price = parseFloat(document.getElementById("pu-prop-price").value) * 100000;
  const location = document.getElementById("pu-prop-location").value;
  const mediaUrl = document.getElementById("pu-prop-media").value;
  
  if (!brdId) {
    alert("Please select a Broadcast Requirement ID first.");
    return;
  }
  
  const brd = broadcasts.find(b => b.id === brdId);
  if (!brd) return;
  
  const isVideo = mediaUrl.endsWith(".mp4") || mediaUrl.includes("video") || mediaUrl.startsWith("blob:") && mediaUrl.includes("video");
  
  const newMatch = {
    id: "RSP" + Date.now(),
    vendorId: vendorId,
    propertyName: name,
    price: price,
    location: location,
    media: {
      images: isVideo ? [] : [mediaUrl || "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=400"],
      videos: isVideo ? [mediaUrl] : []
    },
    status: "Available"
  };
  
  brd.responses.push(newMatch);
  db.setState("vendorBroadcasts", broadcasts);
  db.addAuditLog(null, "Partner Upload", `Partner submitted listing match [${name}] (₹ ${(price/100000).toFixed(0)}L) in ${location} for Broadcast [${brdId}].`);
  
  // Clear form inputs
  document.getElementById("pu-prop-name").value = "";
  document.getElementById("pu-prop-price").value = "";
  document.getElementById("pu-prop-location").value = "";
  document.getElementById("pu-prop-media").value = "";
  
  navigateTo("vendors");
  alert(`✓ Listing Match "${name}" uploaded and submitted to Admin successfully!\n\nLocation: ${location}\nPrice: ₹ ${(price/100000).toFixed(0)} Lakhs`);
}

// Partner Submission Delete Handler
function deletePartnerSubmission(brdId, respId) {
  if (!confirm("Are you sure you want to delete this partner submission response?")) return;
  const db = window.store;
  const broadcasts = db.getState("vendorBroadcasts") || [];
  const brd = broadcasts.find(b => b.id === brdId);
  if (!brd) return;
  
  brd.responses = brd.responses.filter(r => r.id !== respId);
  db.setState("vendorBroadcasts", broadcasts);
  db.addAuditLog(null, "Response Delete", `Deleted partner submission response [${respId}] from Broadcast [${brdId}].`);
  navigateTo("vendors");
}

// Partner Submission Edit Handler
function editPartnerSubmission(brdId, respId) {
  const db = window.store;
  const broadcasts = db.getState("vendorBroadcasts") || [];
  const brd = broadcasts.find(b => b.id === brdId);
  if (!brd) return;
  const resp = brd.responses.find(r => r.id === respId);
  if (!resp) return;
  
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  const mediaUrl = (resp.media.images && resp.media.images[0]) || (resp.media.videos && resp.media.videos[0]) || "";
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">Edit Partner Submission</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <form onsubmit="submitEditPartnerSubmissionForm(event, '${brdId}', '${respId}')">
      <div class="modal-body" style="display:flex; flex-direction:column; gap:12px;">
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Name</label>
          <input type="text" class="glass-input" id="ep-prop-name" value="${resp.propertyName}" required style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Price (Lakhs)</label>
          <input type="number" class="glass-input" id="ep-prop-price" value="${(resp.price/100000).toFixed(0)}" required style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Property Location</label>
          <input type="text" class="glass-input" id="ep-prop-location" value="${resp.location || ''}" required style="width:100%;"/>
        </div>
        <div>
          <label style="font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:4px;">Media URL</label>
          <input type="text" class="glass-input" id="ep-prop-media" value="${mediaUrl}" style="width:100%;"/>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="glass-btn" onclick="closeGlobalModal()">Cancel</button>
        <button type="submit" class="glass-btn glass-btn-accent">Save Changes</button>
      </div>
    </form>
  `;
  overlay.classList.add("active");
}

function submitEditPartnerSubmissionForm(ev, brdId, respId) {
  ev.preventDefault();
  const db = window.store;
  const broadcasts = db.getState("vendorBroadcasts") || [];
  const brd = broadcasts.find(b => b.id === brdId);
  if (!brd) return;
  const resp = brd.responses.find(r => r.id === respId);
  if (!resp) return;
  
  const name = document.getElementById("ep-prop-name").value;
  const price = parseFloat(document.getElementById("ep-prop-price").value) * 100000;
  const location = document.getElementById("ep-prop-location").value;
  const mediaUrl = document.getElementById("ep-prop-media").value;
  
  const isVideo = mediaUrl.endsWith(".mp4") || mediaUrl.includes("video") || mediaUrl.startsWith("blob:") && mediaUrl.includes("video");
  
  resp.propertyName = name;
  resp.price = price;
  resp.location = location;
  resp.media = {
    images: isVideo ? [] : [mediaUrl],
    videos: isVideo ? [mediaUrl] : []
  };
  
  db.setState("vendorBroadcasts", broadcasts);
  db.addAuditLog(null, "Response Edit", `Edited partner submission response [${respId}] under Broadcast [${brdId}].`);
  
  closeGlobalModal();
  navigateTo("vendors");
  alert("✓ Partner submission edited successfully!");
}

// Lightbox media viewer for Partner Response Attachments
function viewPartnerResponseMedia(brdId, respId, type) {
  const db = window.store;
  const broadcasts = db.getState("vendorBroadcasts") || [];
  const brd = broadcasts.find(b => b.id === brdId);
  if (!brd) return;
  const resp = brd.responses.find(r => r.id === respId);
  if (!resp) return;
  
  const overlay = document.getElementById("global-modal-overlay");
  const wrapper = document.getElementById("global-modal-wrapper");
  if (!overlay || !wrapper) return;
  
  const images = resp.media && resp.media.images ? resp.media.images : [];
  const videos = resp.media && resp.media.videos ? resp.media.videos : [];
  
  wrapper.innerHTML = `
    <div class="modal-header">
      <h2 style="font-family: var(--font-display); font-weight: 700;">🎥 Partner Media Preview: ${resp.propertyName}</h2>
      <button class="icon-btn" onclick="closeGlobalModal()" style="border:none; background:transparent; font-size: 1.2rem;">✕</button>
    </div>
    <div class="modal-body" style="display:flex; justify-content:center; align-items:center; max-height:70vh; overflow-y:auto; padding:20px;">
      ${type === 'images' && images.length > 0 ? `
        <img src="${images[0]}" style="max-width:100%; max-height:450px; border-radius:8px; border:1px solid rgba(255,255,255,0.1); box-shadow:var(--shadow-main);"/>
      ` : ''}
      ${type === 'videos' && videos.length > 0 ? `
        <video src="${videos[0]}" controls autoplay style="max-width:100%; max-height:450px; border-radius:8px; border:1px solid rgba(255,255,255,0.1); box-shadow:var(--shadow-main);"></video>
      ` : ''}
    </div>
    <div class="modal-footer">
      <button class="glass-btn glass-btn-accent" onclick="closeGlobalModal()">Close</button>
    </div>
  `;
  overlay.classList.add("active");
}


