(function () {
  const CFG = window.LOGISTICS_CONFIG;
  const STORAGE_CUSTOM_CARGO = "au_logistics_custom_cargo_v1";
  const STORAGE_HISTORY = "au_logistics_quote_history_v1";
  const STORAGE_AUTH = "au_logistics_auth_ok_v1";

  let customCargo = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_CARGO) || "[]");
  let historyList = JSON.parse(localStorage.getItem(STORAGE_HISTORY) || "[]");
  let weightUnit = "kg"; // 'kg' or 'jin'
  let selectedCargo = null;
  let mixedItems = [];
  let lastResult = null;

  const $ = (id) => document.getElementById(id);

  function getAllCargo() {
    return [...window.CARGO_CATALOG, ...customCargo];
  }

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2200);
  }

  function fmtMoney(n) {
    return "¥" + Math.round(n).toLocaleString("zh-CN");
  }

  function tierBadgeHtml(tierId) {
    const t = CFG.tiers[tierId];
    return `<span class="badge badge-${t.color}">${t.shortName} · ${t.badgeText}</span>`;
  }

  // ==================== 1. Access Gate ====================
  function initGate() {
    if (localStorage.getItem(STORAGE_AUTH) === "1") {
      $("gateOverlay").style.display = "none";
      return;
    }
    const tryUnlock = () => {
      const val = $("gatePinInput").value.trim();
      if (val === CFG.accessPin) {
        localStorage.setItem(STORAGE_AUTH, "1");
        $("gateOverlay").style.display = "none";
        showToast("欢迎进入中澳海运报价中台");
      } else {
        $("gateError").textContent = "口令不正确，请重试（默认：8888）";
      }
    };
    $("gateSubmitBtn").addEventListener("click", tryUnlock);
    $("gatePinInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") tryUnlock();
    });
  }

  // ==================== 2. Tabs ====================
  function initTabs() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        document.querySelectorAll(".nav-tab").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        $("tab-" + target).classList.add("active");
        if (target === "catalog") renderCatalogTable();
        if (target === "history") renderHistoryTable();
      });
    });
  }

  // ==================== 3. Quick Chips & Cargo Search ====================
  const QUICK_PICKS = [
    { label: "🍚 大米", id: "t3-01", hot: true },
    { label: "🌭 火腿肠", id: "t3-04", hot: true },
    { label: "🍗 凤爪/卤味", id: "t3-05", hot: true },
    { label: "🥥 椰汁/饮料", id: "t2-11", hot: false },
    { label: "🧸 捏捏玩具", id: "t2-14", hot: false },
    { label: "🪑 实木家具", id: "t2-01", hot: false },
    { label: "🧱 瓷砖/岩板", id: "t1-03", hot: false },
    { label: "💄 化妆品", id: "t3-30", hot: true },
    { label: "⚙️ 二手设备", id: "t3-34", hot: true },
    { label: "🍶 料酒", id: "t3-20", hot: true },
    { label: "📦 餐盒/纸盒", id: "t1-11", hot: false }
  ];

  function initQuickChips() {
    const wrap = $("quickChips");
    wrap.innerHTML = QUICK_PICKS.map(
      (q) => `<button type="button" class="chip ${q.hot ? "hot" : ""}" data-id="${q.id}">${q.label}</button>`
    ).join("");
    wrap.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = getAllCargo().find((c) => c.id === btn.dataset.id);
        if (item) selectCargoItem(item);
      });
    });
  }

  function selectCargoItem(item) {
    selectedCargo = item;
    $("cargoSearch").value = item.name;
    $("customItemName").value = item.name;
    $("tierSelect").value = String(item.tier);
    if (item.densityKgPerCbm > 0) {
      $("densityInput").value = item.densityKgPerCbm;
    }
    $("searchDropdown").classList.remove("open");

    const banner = $("selectedCargoBanner");
    banner.style.display = "flex";
    banner.className = `cargo-banner tier-${item.tier}`;
    banner.innerHTML = `
      <div>
        <div style="font-weight:700;margin-bottom:2px;">已匹配：${item.name} ${tierBadgeHtml(item.tier)}</div>
        <div style="opacity:0.88;">${item.tier === 0 ? item.note : `经验密度约 <strong>${item.densityKgPerCbm} KG/方</strong> ｜ ${item.note}`}</div>
      </div>
    `;
    recalculate();
  }

  function initCargoSearch() {
    const input = $("cargoSearch");
    const dd = $("searchDropdown");

    const renderDropdown = (query) => {
      const q = (query || "").trim().toLowerCase();
      const terms = q.split(/\s+/).filter(Boolean);
      const matches = getAllCargo()
        .map((c) => {
          if (!terms.length) return { item: c, score: 1 };
          const nameL = c.name.toLowerCase();
          const kwL = (c.keywords || "").toLowerCase();
          const catL = c.category.toLowerCase();
          const noteL = (c.note || "").toLowerCase();
          const haystack = `${nameL} ${kwL} ${catL} ${noteL}`;
          if (!terms.every((t) => haystack.includes(t))) return null;
          let score = 1;
          if (nameL.includes(q)) score += 10;
          if (kwL.split(",").some((k) => k.trim() === q)) score += 20;
          else if (kwL.includes(q)) score += 6;
          return { item: c, score };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.item);

      if (!matches.length) {
        dd.innerHTML = `<div class="search-item"><div><div class="search-item-name">未在预设库找到“${query}”</div><div class="search-item-meta">可直接在下方手动选择档位并输入品名与重量，或在「全品类查价库」新增该品类</div></div></div>`;
      } else {
        dd.innerHTML = matches
          .slice(0, 30)
          .map(
            (c) => `
            <div class="search-item" data-id="${c.id}">
              <div>
                <div class="search-item-name">${c.name}</div>
                <div class="search-item-meta">${c.category}${c.densityKgPerCbm ? ` · 约 ${c.densityKgPerCbm} KG/方` : ""}</div>
              </div>
              <div>${tierBadgeHtml(c.tier)}</div>
            </div>`
          )
          .join("");
        dd.querySelectorAll(".search-item[data-id]").forEach((el) => {
          el.addEventListener("click", () => {
            const found = getAllCargo().find((x) => x.id === el.dataset.id);
            if (found) selectCargoItem(found);
          });
        });
      }
      dd.classList.add("open");
    };

    input.addEventListener("focus", () => renderDropdown(input.value));
    input.addEventListener("input", () => renderDropdown(input.value));
    document.addEventListener("click", (e) => {
      if (!input.contains(e.target) && !dd.contains(e.target)) {
        dd.classList.remove("open");
      }
    });
  }

  // ==================== 4. Weight / Dimension Sync ====================
  function toKg(val) {
    const n = parseFloat(val) || 0;
    return weightUnit === "jin" ? n / 2 : n;
  }

  function initWeightAndDimEvents() {
    // Unit toggle
    $("weightUnitToggle").querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextUnit = btn.dataset.unit;
        if (nextUnit === weightUnit) return;
        // Convert displayed numbers cleanly
        const uw = parseFloat($("unitWeight").value);
        const tw = parseFloat($("totalWeight").value);
        if (!isNaN(uw) && uw > 0) $("unitWeight").value = nextUnit === "jin" ? +(uw * 2).toFixed(2) : +(uw / 2).toFixed(2);
        if (!isNaN(tw) && tw > 0) $("totalWeight").value = nextUnit === "jin" ? +(tw * 2).toFixed(2) : +(tw / 2).toFixed(2);
        weightUnit = nextUnit;
        $("weightUnitToggle").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".unit-label").forEach((el) => (el.textContent = weightUnit === "jin" ? "斤" : "KG"));
        recalculate();
      });
    });

    const syncTotalWeightFromUnit = () => {
      const uw = parseFloat($("unitWeight").value);
      const cnt = parseFloat($("itemCount").value);
      if (!isNaN(uw) && uw > 0 && !isNaN(cnt) && cnt > 0) {
        $("totalWeight").value = +(uw * cnt).toFixed(2);
      }
      recalculate();
    };

    $("unitWeight").addEventListener("input", syncTotalWeightFromUnit);
    $("itemCount").addEventListener("input", () => {
      syncTotalWeightFromUnit();
      syncDimOverLength();
    });
    $("totalWeight").addEventListener("input", recalculate);

    const syncDimOverLength = () => {
      const L = parseFloat($("dimL").value) || 0;
      const W = parseFloat($("dimW").value) || 0;
      const H = parseFloat($("dimH").value) || 0;
      if (Math.max(L, W, H) > CFG.overLengthCm) {
        $("overLengthCheck").checked = true;
      }
      recalculate();
    };

    ["dimL", "dimW", "dimH"].forEach((id) => $(id).addEventListener("input", syncDimOverLength));
    ["manualCbm", "densityInput", "tierSelect", "customItemName", "destCity", "tailgatePallets", "declaredValue", "insuranceRate"].forEach((id) => {
      $(id).addEventListener("input", recalculate);
      $(id).addEventListener("change", recalculate);
    });

    // Australian 4-digit postcode auto-detection
    $("destPostcode").addEventListener("input", () => {
      const raw = $("destPostcode").value.replace(/\D/g, "").slice(0, 4);
      $("destPostcode").value = raw;
      const hint = $("postcodeHint");
      if (raw.length < 4) {
        hint.textContent = raw.length > 0 ? "请输入完整 4 位澳洲邮编" : "";
        hint.style.color = "var(--muted)";
        recalculate();
        return;
      }
      const code = parseInt(raw, 10);
      if ((code >= 2000 && code <= 2234) || (code >= 2555 && code <= 2574) || (code >= 2740 && code <= 2770)) {
        $("destCity").value = "sydney";
        hint.textContent = "✅ 已识别：悉尼大都会区（核心区30km内免派送）";
        hint.style.color = "var(--emerald)";
      } else if (code >= 2000 && code <= 2999) {
        $("destCity").value = "sydney";
        hint.textContent = "⚠️ 新州外围/堪培拉（可能超悉尼仓30km，建议核实距离）";
        hint.style.color = "var(--amber)";
      } else if ((code >= 3000 && code <= 3207) || (code >= 3800 && code <= 3810) || (code >= 3910 && code <= 3920) || (code >= 3975 && code <= 3978)) {
        $("destCity").value = "melbourne";
        hint.textContent = "✅ 已识别：墨尔本大都会区（核心区30km内免派送）";
        hint.style.color = "var(--emerald)";
      } else if (code >= 3000 && code <= 3999) {
        $("destCity").value = "melbourne";
        hint.textContent = "⚠️ 维州外围（可能超墨尔本仓30km，建议核实距离）";
        hint.style.color = "var(--amber)";
      } else if (code >= 4000 && code <= 4999) {
        $("destCity").value = "brisbane";
        hint.textContent = "🗺️ 昆州/布里斯班（悉尼仓转运 · 实报实销）";
        hint.style.color = "var(--primary)";
      } else if (code >= 5000 && code <= 5999) {
        $("destCity").value = "adelaide";
        hint.textContent = "🗺️ 南澳/阿德莱德（墨尔本仓转运 · 实报实销）";
        hint.style.color = "var(--primary)";
      } else if (code >= 6000 && code <= 6999) {
        $("destCity").value = "perth";
        hint.textContent = "🗺️ 西澳/珀斯（墨尔本仓转运 · 实报实销）";
        hint.style.color = "var(--primary)";
      } else if (code >= 7000 && code <= 7999) {
        $("destCity").value = "melbourne";
        hint.textContent = "⚠️ 塔斯马尼亚偏远区（墨尔本仓转运 · 实报实销）";
        hint.style.color = "var(--amber)";
      } else if (code >= 800 && code <= 999) {
        $("destCity").value = "adelaide";
        hint.textContent = "⚠️ 北领地偏远区（跨州转运 · 实报实销）";
        hint.style.color = "var(--amber)";
      } else {
        hint.textContent = "未匹配到常见澳洲邮编，请手动确认城市";
        hint.style.color = "var(--rose)";
      }
      recalculate();
    });

    $("tailgateCheck").addEventListener("change", () => {
      $("tailgatePallets").style.display = $("tailgateCheck").checked ? "block" : "none";
      recalculate();
    });
    $("overLengthCheck").addEventListener("change", recalculate);
    $("insuranceCheck").addEventListener("change", () => {
      $("insuranceFields").style.display = $("insuranceCheck").checked ? "grid" : "none";
      recalculate();
    });

    $("resetFormBtn").addEventListener("click", () => {
      selectedCargo = null;
      mixedItems = [];
      $("cargoSearch").value = "";
      $("customItemName").value = "";
      $("selectedCargoBanner").style.display = "none";
      $("unitWeight").value = "";
      $("itemCount").value = "";
      $("totalWeight").value = "";
      $("dimL").value = "";
      $("dimW").value = "";
      $("dimH").value = "";
      $("manualCbm").value = "";
      $("tailgateCheck").checked = false;
      $("tailgatePallets").style.display = "none";
      $("overLengthCheck").checked = false;
      $("insuranceCheck").checked = false;
      $("insuranceFields").style.display = "none";
      $("declaredValue").value = "";
      $("destPostcode").value = "";
      $("postcodeHint").textContent = "";
      $("customerNote").value = "";
      renderMixedList();
      recalculate();
    });
  }

  // ==================== 5. Build Current Item Snapshot ====================
  function getCurrentInputItem() {
    const tier = parseInt($("tierSelect").value, 10);
    const name = $("customItemName").value.trim() || (selectedCargo ? selectedCargo.name : "未命名货物");
    const count = parseFloat($("itemCount").value) || 0;
    const totalKg = toKg($("totalWeight").value);
    const density = parseFloat($("densityInput").value) || 300;

    const L = parseFloat($("dimL").value) || 0;
    const W = parseFloat($("dimW").value) || 0;
    const H = parseFloat($("dimH").value) || 0;
    const manualCbm = parseFloat($("manualCbm").value) || 0;

    let actualCbm = 0;
    let cbmSource = "none"; // 'manual' | 'dim' | 'estimated' | 'none'

    if (manualCbm > 0) {
      actualCbm = manualCbm;
      cbmSource = "manual";
    } else if (L > 0 && W > 0 && H > 0) {
      const qty = count > 0 ? count : 1;
      actualCbm = ((L * W * H) / 1000000) * qty;
      cbmSource = "dim";
    } else if (totalKg > 0 && density > 0) {
      actualCbm = totalKg / density;
      cbmSource = "estimated";
    }

    const isOverLength = Math.max(L, W, H) > CFG.overLengthCm;
    return {
      name,
      tier,
      count,
      totalKg,
      actualCbm,
      cbmSource,
      density,
      isOverLength
    };
  }

  function initMixedList() {
    $("addToListBtn").addEventListener("click", () => {
      const item = getCurrentInputItem();
      if (item.tier === 0) {
        showToast("🚫 禁运物品不能加入清单！");
        return;
      }
      if (item.totalKg <= 0 && item.actualCbm <= 0) {
        showToast("请先输入重量或体积/尺寸");
        return;
      }
      mixedItems.push(item);
      // Clear numeric inputs for next item
      $("unitWeight").value = "";
      $("itemCount").value = "";
      $("totalWeight").value = "";
      $("dimL").value = "";
      $("dimW").value = "";
      $("dimH").value = "";
      $("manualCbm").value = "";
      renderMixedList();
      recalculate();
      showToast(`已加入：${item.name}`);
    });
  }

  function renderMixedList() {
    const wrap = $("mixedListContainer");
    const list = $("mixedList");
    if (!mixedItems.length) {
      wrap.style.display = "none";
      list.innerHTML = "";
      return;
    }
    wrap.style.display = "block";
    list.innerHTML = mixedItems
      .map(
        (it, idx) => `
        <div class="item-row">
          <div>
            <strong>${it.name}</strong> ${tierBadgeHtml(it.tier)}
            <div style="color:var(--muted);font-size:11.5px;margin-top:2px;">
              重 ${it.totalKg.toFixed(1)} KG（${(it.totalKg * 2).toFixed(0)} 斤） ｜ 
              ${it.cbmSource === "estimated" ? "估算" : "实测"}体积 ${it.actualCbm.toFixed(2)} 方
            </div>
          </div>
          <button type="button" class="btn btn-danger-ghost" data-idx="${idx}">删除</button>
        </div>`
      )
      .join("");
    list.querySelectorAll("[data-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mixedItems.splice(parseInt(btn.dataset.idx, 10), 1);
        renderMixedList();
        recalculate();
      });
    });
  }

  // ==================== 6. Core Pricing Engine ====================
  function recalculate() {
    const activeItems = [...mixedItems];
    const current = getCurrentInputItem();
    if (current.totalKg > 0 || current.actualCbm > 0 || current.tier === 0) {
      if (mixedItems.length === 0 || current.totalKg > 0 || current.actualCbm > 0) {
        activeItems.push(current);
      }
    }

    const hasProhibited = activeItems.some((i) => i.tier === 0);
    $("prohibitedAlert").style.display = hasProhibited ? "block" : "none";

    if (!activeItems.length || hasProhibited) {
      $("resTotalPrice").textContent = hasProhibited ? "禁止承运" : "¥0";
      $("resBillingCbm").textContent = "0.00 方";
      $("resPerKg").textContent = "- 元/KG";
      $("resPerJin").textContent = "- 元/斤";
      $("resTierLabel").textContent = hasProhibited ? "🚫 绝对禁运红线" : "请输入货物重量或尺寸";
      $("breakdownList").innerHTML = "";
      $("freeAllowanceCallout").style.display = "none";
      $("interstateCallout").style.display = "none";
      $("wechatScript").textContent = hasProhibited
        ? "该货品属于烟酒或中国法律明令禁止出口物品，无法承运。"
        : "请在左侧选择货物并输入重量（或件数/尺寸），系统将自动生成发给客户的报价话术。";
      $("profCost").textContent = "¥0";
      $("profGross").textContent = "¥0";
      $("profMargin").textContent = "0%";
      lastResult = null;
      return;
    }

    // Mixed-load rule: take highest tier
    const effectiveTierId = Math.max(...activeItems.map((i) => i.tier));
    const tierInfo = CFG.tiers[effectiveTierId];
    const totalKg = activeItems.reduce((s, i) => s + i.totalKg, 0);
    const totalActualCbm = activeItems.reduce((s, i) => s + i.actualCbm, 0);
    const hasEstimatedCbm = activeItems.some((i) => i.cbmSource === "estimated");
    const weightCbm = totalKg / CFG.maxKgPerCbm;

    // Chargeable CBM = max(actual/estimated CBM, weight/500, 1.0 min CBM)
    const rawBillingCbm = Math.max(totalActualCbm, weightCbm, CFG.minCbm);
    // Keep 2 decimal places
    const billingCbm = Math.round(rawBillingCbm * 100) / 100;

    let governingReason = "按实际/估算体积计费";
    if (billingCbm === CFG.minCbm && totalActualCbm < CFG.minCbm && weightCbm < CFG.minCbm) {
      governingReason = "按最低起运门槛 1.00 方计费";
    } else if (weightCbm >= totalActualCbm && weightCbm >= CFG.minCbm) {
      governingReason = `重货按重量折算（${totalKg.toFixed(0)}KG ÷ 500 = ${weightCbm.toFixed(2)}方）`;
    } else if (hasEstimatedCbm) {
      governingReason = "按品类经验密度估算体积计费";
    }

    const baseFreight = billingCbm * tierInfo.pricePerCbm;
    const isOverLength = $("overLengthCheck").checked || activeItems.some((i) => i.isOverLength);
    const overLengthFee = isOverLength ? baseFreight * CFG.overLengthFeeRate : 0;

    const tailgateFee = $("tailgateCheck").checked
      ? (parseInt($("tailgatePallets").value, 10) || 1) * CFG.tailgateFeePerPallet
      : 0;

    const declaredVal = parseFloat($("declaredValue").value) || 0;
    const insRate = parseFloat($("insuranceRate").value) || 0.03;
    const insuranceFee = $("insuranceCheck").checked && declaredVal > 0 ? declaredVal * insRate : 0;

    const grandTotal = baseFreight + overLengthFee + tailgateFee + insuranceFee;

    const dest = $("destCity").value;
    const destMap = {
      sydney: { name: "悉尼", core: true, hub: "悉尼仓" },
      melbourne: { name: "墨尔本", core: true, hub: "墨尔本仓" },
      brisbane: { name: "布里斯班", core: false, hub: "悉尼仓" },
      adelaide: { name: "阿德莱德", core: false, hub: "墨尔本仓" },
      perth: { name: "珀斯", core: false, hub: "墨尔本仓" }
    };
    const destInfo = destMap[dest];

    // Update Hero
    $("resTierLabel").textContent = `${tierInfo.name}（${tierInfo.pricePerCbm.toLocaleString()}元/方）`;
    $("resEstimateTag").textContent = hasEstimatedCbm ? "按经验密度估算" : "按实测尺寸精确算";
    $("resTotalPrice").textContent = fmtMoney(grandTotal);
    $("resBillingCbm").textContent = `${billingCbm.toFixed(2)} 方`;
    if (totalKg > 0) {
      $("resPerKg").textContent = `${(grandTotal / totalKg).toFixed(1)} 元/KG`;
      $("resPerJin").textContent = `${(grandTotal / (totalKg * 2)).toFixed(2)} 元/斤`;
    } else {
      $("resPerKg").textContent = "- 元/KG";
      $("resPerJin").textContent = "- 元/斤";
    }

    // Breakdown rows
    const rows = [
      { label: "货物总重量", val: `${totalKg.toFixed(1)} KG（${(totalKg * 2).toFixed(0)} 斤）` },
      { label: hasEstimatedCbm ? "估算实际体积（按经验密度）" : "实际测量体积", val: `${totalActualCbm.toFixed(2)} 方` },
      { label: "重量折算方数（÷500KG/方）", val: `${weightCbm.toFixed(2)} 方` },
      { label: "最终计费方数（取大值，1方起）", val: `${billingCbm.toFixed(2)} 方（${governingReason}）`, hl: true },
      { label: `基础双清运费（${tierInfo.pricePerCbm}元/方）`, val: fmtMoney(baseFreight) }
    ];
    if (overLengthFee > 0) rows.push({ label: "超长 3 米装卸费（+30%）", val: fmtMoney(overLengthFee) });
    if (tailgateFee > 0) rows.push({ label: "私人地址尾板卸货费", val: fmtMoney(tailgateFee) });
    if (insuranceFee > 0) rows.push({ label: `全额保价费（${(insRate * 100).toFixed(0)}%）`, val: fmtMoney(insuranceFee) });
    if (activeItems.length > 1) {
      const tiersUsed = new Set(activeItems.map((i) => i.tier));
      if (tiersUsed.size > 1) {
        rows.push({ label: "混装提示", val: `含多档混装，已按最高档（${tierInfo.shortName}）计价` });
      }
    }

    $("breakdownList").innerHTML = rows
      .map((r) => `<div class="breakdown-row ${r.hl ? "highlight" : ""}"><span>${r.label}</span><strong>${r.val}</strong></div>`)
      .join("");

    // Free remaining allowance (Upsell / Trust builder!)
    const remKg = Math.max(0, billingCbm * CFG.maxKgPerCbm - totalKg);
    const remCbm = Math.max(0, billingCbm - totalActualCbm);
    if (remKg >= 30 && remCbm >= 0.15) {
      $("freeAllowanceCallout").style.display = "block";
      $("freeAllowanceCallout").innerHTML = `💡 <strong>帮客户省钱话术亮点：</strong>本单按 ${billingCbm.toFixed(2)} 方计费，里面还剩约 <strong>${Math.floor(remKg * 2)} 斤（${Math.floor(remKg)} KG / ${remCbm.toFixed(2)} 方）免费额度</strong>！可提醒客户顺手搭点同档位或低档位货物，<strong>不加一分运费</strong>！`;
    } else {
      $("freeAllowanceCallout").style.display = "none";
    }

    // Interstate callout
    if (!destInfo.core) {
      $("interstateCallout").style.display = "block";
      $("interstateCallout").innerHTML = `🗺️ <strong>外州转运提示（${destInfo.name}）：</strong>以上价格为双清包税直达<strong>${destInfo.hub}</strong>的费用。到仓后支持客户自提，或由我司免费协助对接澳洲本地卡车行转运，<strong>内陆派送费按实际账单实报实销</strong>。`;
    } else {
      $("interstateCallout").style.display = "none";
    }

    // Generate WeChat Customer Script
    const postcodeVal = $("destPostcode").value.trim();
    const destLabelWithPost = postcodeVal ? `${destInfo.name}（邮编 ${postcodeVal}）` : destInfo.name;
    const itemNamesStr = activeItems.map((i) => i.name).join(" + ");
    const weightStr = totalKg > 0 ? `${(totalKg * 2).toFixed(0)}斤（${totalKg.toFixed(0)}KG）` : `${totalActualCbm.toFixed(2)}方`;
    const unitPriceHint = totalKg > 0 ? `，算下来折合才 ${(grandTotal / (totalKg * 2)).toFixed(2)} 元/斤（${(grandTotal / totalKg).toFixed(1)} 元/KG）` : "";
    const deliveryLine = destInfo.core
      ? `✅ 尾程派送：${destLabelWithPost}，${destInfo.name}市区30公里内免费大卡车送货上门（商业地址有叉车免卸货），也支持免费仓库自提${tailgateFee > 0 ? `（已含私人地址尾板费 ${fmtMoney(tailgateFee)}）` : ""}。`
      : `✅ 尾程提货：目的地 ${destLabelWithPost}，以上为双清包税到【${destInfo.hub}】的价格，到仓后支持您自提，或我们免费帮您对接澳洲本地卡车转运，内陆运费按卡车行账单实报实销。`;
    const freeLine =
      remKg >= 30 && remCbm >= 0.15
        ? `\n💡 顺便提醒您：这 ${billingCbm.toFixed(2)} 方里还空出约 ${Math.floor(remKg * 2)} 斤（约 ${remCbm.toFixed(2)} 方）的免费额度，您可以顺手搭点其他货一起发，只要不超总重和体积，一分运费都不多收！`
        : "";

    const script = `老板您好！帮您核算好啦：
📦 货品：${itemNamesStr}（约 ${weightStr}）
📍 目的地：${destLabelWithPost}
💰 对应渠道：${tierInfo.name}（${tierInfo.pricePerCbm.toLocaleString()} 元/方，1方起运，单方限重500KG）
📊 预估费用：按 ${billingCbm.toFixed(2)} 方计费，双清包税总计约 ${fmtMoney(grandTotal)}${unitPriceHint}！${hasEstimatedCbm ? "\n（注：目前按行业经验密度估算，最终精确费用以货到广东中山仓实测体积/重量为准）" : ""}${freeLine}

${deliveryLine}
🚢 时效保障：广东中山仓直发，7~10天固定装柜，海运双清约35天签收；货到中山仓出具正规提货单确认体积后再付款！海关查扣全额退运费 + 额外赔付 3 倍运费。`;

    $("wechatScript").textContent = script;

    // Internal Profit
    const internalCost = billingCbm * CFG.costPerCbm + tailgateFee * 0.9; // Tailgate is pass-through ~500
    const grossProfit = grandTotal - internalCost;
    const marginPct = grandTotal > 0 ? (grossProfit / grandTotal) * 100 : 0;
    $("profCost").textContent = fmtMoney(internalCost);
    $("profGross").textContent = fmtMoney(grossProfit);
    $("profMargin").textContent = `${marginPct.toFixed(1)}%`;

    lastResult = {
      id: "Q" + Date.now(),
      time: new Date().toLocaleString("zh-CN", { hour12: false }),
      customer: $("customerNote").value.trim() || "未填写客户",
      itemsSummary: itemNamesStr,
      totalKg,
      billingCbm,
      grandTotal,
      destName: destLabelWithPost,
      tierName: tierInfo.shortName,
      script
    };
  }

  // ==================== 7. Copy, Profit Toggle & History ====================
  function initActions() {
    $("copyScriptBtn").addEventListener("click", async () => {
      const text = $("wechatScript").textContent;
      if (!lastResult) {
        showToast("请先输入有效货物信息");
        return;
      }
      try {
        await navigator.clipboard.writeText(text);
        showToast("✅ 已复制微信话术，直接粘贴发客户！");
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast("✅ 已复制微信话术！");
      }
    });

    $("toggleProfitBtn").addEventListener("click", () => {
      const box = $("profitContent");
      const open = box.style.display === "block";
      box.style.display = open ? "none" : "block";
      $("toggleProfitBtn").textContent = open ? "显示利润" : "隐藏利润";
    });

    $("saveHistoryBtn").addEventListener("click", () => {
      if (!lastResult) {
        showToast("请先算出报价再保存");
        return;
      }
      historyList.unshift(lastResult);
      if (historyList.length > 100) historyList = historyList.slice(0, 100);
      localStorage.setItem(STORAGE_HISTORY, JSON.stringify(historyList));
      showToast("💾 已保存到历史报价记录");
    });

    $("clearHistoryBtn").addEventListener("click", () => {
      if (!confirm("确定清空所有本地历史报价记录吗？")) return;
      historyList = [];
      localStorage.setItem(STORAGE_HISTORY, "[]");
      renderHistoryTable();
      showToast("已清空记录");
    });
  }

  function renderHistoryTable() {
    const empty = $("historyEmpty");
    const tbl = $("historyTable");
    const tbody = $("historyTableBody");
    if (!historyList.length) {
      empty.style.display = "block";
      tbl.style.display = "none";
      return;
    }
    empty.style.display = "none";
    tbl.style.display = "table";
    tbody.innerHTML = historyList
      .map(
        (h, i) => `
        <tr>
          <td style="white-space:nowrap;font-size:12px;color:var(--muted);">${h.time}</td>
          <td><strong>${h.customer}</strong><div style="font-size:11.5px;color:var(--muted);">${h.destName}</div></td>
          <td>${h.itemsSummary}<div style="font-size:11.5px;color:var(--primary);">${h.tierName}</div></td>
          <td><strong>${h.billingCbm.toFixed(2)} 方</strong><div style="font-size:11.5px;color:var(--muted);">${h.totalKg.toFixed(0)} KG</div></td>
          <td><strong style="color:var(--rose);font-size:14px;">${fmtMoney(h.grandTotal)}</strong></td>
          <td><button class="btn btn-outline" style="padding:4px 10px;font-size:12px;" data-copy-idx="${i}">复制话术</button></td>
        </tr>`
      )
      .join("");
    tbody.querySelectorAll("[data-copy-idx]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const rec = historyList[parseInt(btn.dataset.copyIdx, 10)];
        if (rec) {
          await navigator.clipboard.writeText(rec.script);
          showToast("✅ 已复制该条历史报价话术");
        }
      });
    });
  }

  // ==================== 8. Catalog Tab & Custom Cargo ====================
  function initCatalogTab() {
    $("catalogFilterSearch").addEventListener("input", renderCatalogTable);
    $("catalogFilterTier").addEventListener("change", renderCatalogTable);

    $("openAddCargoBtn").addEventListener("click", () => {
      $("addCargoForm").style.display = "block";
    });
    $("cancelNewCargoBtn").addEventListener("click", () => {
      $("addCargoForm").style.display = "none";
    });
    $("saveNewCargoBtn").addEventListener("click", () => {
      const name = $("newCargoName").value.trim();
      const tier = parseInt($("newCargoTier").value, 10);
      const density = parseFloat($("newCargoDensity").value) || 300;
      const keywords = $("newCargoKeywords").value.trim();
      const note = $("newCargoNote").value.trim() || "自定义新增品类";
      if (!name) {
        showToast("请输入货物名称");
        return;
      }
      customCargo.unshift({
        id: "custom-" + Date.now(),
        name,
        category: "团队自定义品类",
        tier,
        densityKgPerCbm: density,
        defaultUnitKg: 10,
        keywords: name + "," + keywords,
        note
      });
      localStorage.setItem(STORAGE_CUSTOM_CARGO, JSON.stringify(customCargo));
      $("newCargoName").value = "";
      $("newCargoKeywords").value = "";
      $("newCargoNote").value = "";
      $("addCargoForm").style.display = "none";
      renderCatalogTable();
      showToast(`✅ 已新增品类：${name}`);
    });
  }

  function renderCatalogTable() {
    const q = $("catalogFilterSearch").value.trim().toLowerCase();
    const tFilter = $("catalogFilterTier").value;
    const rows = getAllCargo()
      .map((c) => {
        if (tFilter !== "all" && String(c.tier) !== tFilter) return null;
        if (!q) return { item: c, score: 1 };
        const nameL = c.name.toLowerCase();
        const kwL = (c.keywords || "").toLowerCase();
        const catL = c.category.toLowerCase();
        const noteL = (c.note || "").toLowerCase();
        if (!`${nameL} ${kwL} ${catL} ${noteL}`.includes(q)) return null;
        let score = 1;
        if (nameL.includes(q)) score += 12;
        if (kwL.split(",").some((k) => k.trim() === q)) score += 25;
        else if (kwL.includes(q)) score += 6;
        return { item: c, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.item);

    $("catalogTableBody").innerHTML = rows
      .map(
        (c) => `
        <tr>
          <td><strong>${c.name}</strong><div style="font-size:11.5px;color:var(--muted);">${c.category}</div></td>
          <td>${tierBadgeHtml(c.tier)}</td>
          <td>${c.densityKgPerCbm ? `<strong>${c.densityKgPerCbm}</strong> KG/方` : "-"}</td>
          <td style="font-size:12px;color:#475569;">${c.note || ""}</td>
          <td>
            ${
              c.tier !== 0
                ? `<button class="btn btn-outline" style="padding:4px 10px;font-size:12px;" data-use-id="${c.id}">去报价</button>`
                : `<span style="color:var(--rose);font-size:12px;font-weight:700;">禁运</span>`
            }
          </td>
        </tr>`
      )
      .join("");

    $("catalogTableBody").querySelectorAll("[data-use-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = getAllCargo().find((x) => x.id === btn.dataset.useId);
        if (item) {
          selectCargoItem(item);
          document.querySelector('.nav-tab[data-tab="calc"]').click();
          showToast(`已带入：${item.name}`);
        }
      });
    });
  }

  // ==================== Boot ====================
  initGate();
  initTabs();
  initQuickChips();
  initCargoSearch();
  initWeightAndDimEvents();
  initMixedList();
  initActions();
  initCatalogTab();

  // Pre-load the user's exact example (1000kg Rice = 1000 bags x 1kg) so it works immediately on open!
  const rice = getAllCargo().find((c) => c.id === "t3-01");
  if (rice) {
    selectCargoItem(rice);
    $("unitWeight").value = "1";
    $("itemCount").value = "1000";
    $("totalWeight").value = "1000";
    recalculate();
  }
})();
