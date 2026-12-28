import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";

const TOTAL = 7;
const EASE = [0.16, 1, 0.3, 1] as const;

export default function Features() {
  const [activeIdx, setActiveIdx] = useState(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!pausedRef.current) {
        setActiveIdx(i => (i + 1) % TOTAL);
      }
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="features" id="features">
      <div className="features-inner">
        <motion.h2
          className="section-title syne !text-[96px]"
          initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0, y: 16 }}
          whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px 0px" }}
          transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
        >Better hiring starts when<br />{" "}<em style={{ fontStyle: "normal", color: "#fff" }}>you are in control</em>.
        </motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.32, ease: EASE }}
        >
        
        </motion.p>
        <div className="features-carousel">
          <motion.div
            className="pcar-track-wrap"
            onMouseEnter={() => { pausedRef.current = true; }}
            onMouseLeave={() => { pausedRef.current = false; }}
            initial={{ opacity: 0, y: 48, rotateX: 8, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.4, ease: EASE }}
            style={{ transformPerspective: 1400 }}
          >
            <div
              className="pcar-track"
              style={{ transform: `translateX(-${(activeIdx * 100) / TOTAL}%)` }}
            >
              <div className="feature-panel" id="p-screening">
                <div>
                  <div className="fp-agent-tag a1 mono">INTELLIGENT SCREENING</div>
                  <h3 className="fp-title syne">Find qualified candidates faster.</h3>
                  <p className="fp-desc">Score applications against role-specific requirements.</p>
                </div>
                <div>
                  <div className="mc">
                    <div className="mc-hdr"><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-ttl">Senior React Engineer · 258 applicants</div></div>
                    <div className="mc-body">
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 11 }}>
                        <div style={{ padding: "3px 8px", borderRadius: 3, fontSize: 9, fontFamily: "'Roboto Mono',monospace", background: "rgba(52,211,153,0.12)", color: "#34D399", border: "1px solid rgba(52,211,153,0.3)" }}>STRONG MATCH 3</div>
                        <div style={{ padding: "3px 8px", borderRadius: 3, fontSize: 9, fontFamily: "'Roboto Mono',monospace", background: "#17171b", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.07)" }}>PARTIAL MATCH 2</div>
                        <div style={{ padding: "3px 8px", borderRadius: 3, fontSize: 9, fontFamily: "'Roboto Mono',monospace", background: "#17171b", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.07)" }}>NOT A MATCH 2</div>
                      </div>
                      <div className="crow"><div className="sr s">94</div><div style={{ flex: 1 }}><div className="cname">Alex Chen</div><div className="crole">Staff Engineer · 8y exp</div></div><div className="ctag s">STRONG MATCH</div></div>
                      <div className="crow"><div className="sr s">88</div><div style={{ flex: 1 }}><div className="cname">Marcus Webb</div><div className="crole">Lead Frontend · 6y exp</div></div><div className="ctag s">STRONG MATCH</div></div>
                      <div className="crow"><div className="sr m">71</div><div style={{ flex: 1 }}><div className="cname">Ayla Torres</div><div className="crole">Senior Dev · 4y exp</div></div><div className="ctag m">PARTIAL MATCH</div></div>
                      <div style={{ marginTop: 10, padding: "9px 11px", background: "rgba(159,115,230,0.05)", borderRadius: 7, border: "1px solid rgba(159,115,230,0.15)" }}>
                        <div style={{ fontSize: 11, fontFamily: "'Geom',sans-serif", fontWeight: 700, color: "var(--teal)", marginBottom: 2 }}>258 résumés scored</div>
                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}>Delivered by next morning</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="feature-panel" id="p-bias">
                <div>
                  <div className="fp-agent-tag a1 mono">EVIDENCE-BASED SCORING</div>
                  <h3 className="fp-title syne">Evaluate skills, not assumptions.</h3>
                  <p className="fp-desc">Reduce the influence of irrelevant personal information.</p>
                </div>
                <div>
                  <div className="mc">
                    <div className="mc-hdr"><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-ttl">Field processing · before scoring</div></div>
                    <div className="mc-body">
                      <div style={{ fontSize: 9, fontFamily: "'Roboto Mono',monospace", color: "rgba(255,255,255,0.4)", letterSpacing: ".06em", marginBottom: 9 }}>EXCLUDED FROM SCORING LAYER</div>
                      <div className="bfield x"><span>🚫</span><span className="bname x">Full Name</span><span className="bst x">STRIPPED</span></div>
                      <div className="bfield x"><span>🚫</span><span className="bname x">Home Address</span><span className="bst x">STRIPPED</span></div>
                      <div className="bfield x"><span>🚫</span><span className="bname x">University Name</span><span className="bst x">STRIPPED</span></div>
                      <div className="bfield x"><span>🚫</span><span className="bname x">Graduation Year</span><span className="bst x">STRIPPED</span></div>
                      <div className="bdiv">PASSES THROUGH</div>
                      <div className="bfield ok"><span>✅</span><span className="bname ok">Skills Evidence</span><span className="bst ok">SCORED</span></div>
                      <div className="bfield ok"><span>✅</span><span className="bname ok">Work History</span><span className="bst ok">SCORED</span></div>
                      <div className="bfield ok"><span>✅</span><span className="bname ok">Scope &amp; Trajectory</span><span className="bst ok">SCORED</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="feature-panel" id="p-jd">
                <div>
                  <div className="fp-agent-tag a1 mono">JOB DESCRIPTION BUILDER</div>
                  <h3 className="fp-title syne">Better hires start with better job posts.</h3>
                  <p className="fp-desc">Create clear job descriptions and screening criteria.</p>
                </div>
                <div>
                  <div className="mc">
                    <div className="mc-hdr"><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-ttl">Driip JD Builder</div></div>
                    <div className="mc-body" style={{ display: "flex", flexDirection: "column" }}>
                      <div className="cbubble"><div className="clbl mono">DRIIP</div><div className="cmsg a">What are the top 3 outcomes you need in the first 90 days?</div></div>
                      <div className="cbubble u"><div className="cmsg u">Own our component library, cut design handoff from 3 days to same-day, lead the mobile migration.</div></div>
                      <div className="cbubble"><div className="clbl mono">DRIIP · JD READY</div>
                        <div className="cmsg a" style={{ paddingBottom: 0 }}>Here&apos;s your job description →
                          <div className="jdprev">
                            <div className="jdprev-lbl mono">Senior React Engineer · Draft v1</div>
                            <div className="jdline" style={{ width: "90%" }}></div>
                            <div className="jdline" style={{ width: "74%" }}></div>
                            <div className="jdline" style={{ width: "82%" }}></div>
                            <div className="jdline" style={{ width: "60%" }}></div>
                            <div style={{ display: "flex", gap: 5, marginTop: 7 }}>
                              <div style={{ padding: "4px 9px", borderRadius: 4, fontSize: 9, fontFamily: "'Roboto Mono',monospace", background: "rgba(52,211,153,0.1)", color: "#34D399", cursor: "pointer", border: "1px solid rgba(52,211,153,0.25)" }}>✓ APPROVE</div>
                              <div style={{ padding: "4px 9px", borderRadius: 4, fontSize: 9, fontFamily: "'Roboto Mono',monospace", background: "#17171b", color: "rgba(255,255,255,0.4)", cursor: "pointer", border: "1px solid rgba(255,255,255,0.07)" }}>EDIT</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="feature-panel" id="p-ats">
                <div>
                  <div className="fp-agent-tag a1 mono">HIRING TOOLS (ATS)</div>
                  <h3 className="fp-title syne">Keep your existing hiring tools.</h3>
                  <p className="fp-desc">Connect supported platforms or upload applications directly.</p>
                </div>
                <div>
                  <div className="mc">
                    <div className="mc-hdr"><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-ttl">Connected hiring tools</div></div>
                    <div className="mc-body">
                      <div className="ats-grid">
                        <div className="ats-item"><div className="ats-ico logo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/ats/lever.png" alt="Lever" /></div><div><div className="ats-nm syne">Lever</div><div className="ats-st" style={{ color: "var(--teal)" }}>● Connected</div></div></div>
                        <div className="ats-item"><div className="ats-ico logo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/ats/ashby.png" alt="Ashby" /></div><div><div className="ats-nm syne">Ashby</div><div className="ats-st" style={{ color: "var(--dim)" }}>○ Connect</div></div></div>
                        <div className="ats-item"><div className="ats-ico logo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/ats/hibob.svg" alt="HiBob" /></div><div><div className="ats-nm syne">HiBob</div><div className="ats-st" style={{ color: "var(--dim)" }}>○ Connect</div></div></div>
                        <div className="ats-full"><div className="ats-ico" style={{ background: "#17171b", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.07)", fontSize: 16 }}>📁</div><div><div className="ats-nm syne">Manual upload</div><div className="ats-st" style={{ color: "rgba(255,255,255,0.4)" }}>PDF · DOCX · Plain text</div></div></div>
                      </div>
                      <div style={{ marginTop: 10, padding: "8px 11px", background: "#17171b", borderRadius: 7, fontSize: 10, color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.07)" }}><span style={{ fontFamily: "'Roboto Mono',monospace", color: "var(--teal)" }}>↻</span> Synced 14 min ago · <strong style={{ color: "rgba(255,255,255,0.85)" }}>23 new applications</strong> scored</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="feature-panel" id="p-transparency">
                <div>
                  <div className="fp-agent-tag a1 mono">SCORE TRANSPARENCY</div>
                  <h3 className="fp-title syne">Know how every candidate is scored.</h3>
                  <p className="fp-desc">Review scoring evidence and make better hiring decisions.</p>
                </div>
                <div>
                  <div className="mc">
                    <div className="mc-hdr"><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-ttl">Alex Chen · Score breakdown</div></div>
                    <div className="mc-body">
                      <div className="srow"><div className="slbl"><span className="slbl-t">Required Skills</span><span className="slbl-v mono">4/5 met</span></div><div className="sbar"><div className="sbar-f" style={{ width: "80%" }}></div></div></div>
                      <div className="srow"><div className="slbl"><span className="slbl-t">Experience Band</span><span className="slbl-v mono">Within range</span></div><div className="sbar"><div className="sbar-f" style={{ width: "100%" }}></div></div></div>
                      <div className="srow"><div className="slbl"><span className="slbl-t">Scope Signals</span><span className="slbl-v mono">3/4 present</span></div><div className="sbar"><div className="sbar-f" style={{ width: "75%" }}></div></div></div>
                      <div className="srow"><div className="slbl"><span className="slbl-t">Growth Markers</span><span className="slbl-v mono">Strong</span></div><div className="sbar"><div className="sbar-f" style={{ width: "92%" }}></div></div></div>
                      <div className="stotal"><div><div className="stotal-lbl">Composite Score</div><div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>Scored against your criteria</div></div><div className="stotal-val">94<span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>/100</span></div></div>
                      <div style={{ display: "flex", gap: 6, marginTop: 9 }}>
                        <div style={{ padding: "5px 9px", borderRadius: 4, fontSize: 9, fontFamily: "'Roboto Mono',monospace", background: "rgba(52,211,153,0.1)", color: "#34D399", border: "1px solid rgba(52,211,153,0.25)", cursor: "pointer" }}>OVERRIDE CRITERION</div>
                        <div style={{ padding: "5px 9px", borderRadius: 4, fontSize: 9, fontFamily: "'Roboto Mono',monospace", background: "#17171b", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.07)", cursor: "pointer" }}>VIEW AUDIT LOG</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="feature-panel" id="p-scheduling">
                <div>
                  <div className="fp-agent-tag a2 mono">INTERVIEW SCHEDULING</div>
                  <h3 className="fp-title syne">Reclaim time to grow your business.</h3>
                  <p className="fp-desc">Coordinate candidates and interviewers.</p>
                </div>
                <div>
                  <div className="mc">
                    <div className="mc-hdr"><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-ttl mono">Interview Scheduler · Alex Chen</div></div>
                    <div className="mc-body">
                      <div className="wf-steps">
                        <div className="wf-step done">Interviewers ✓</div><div className="wf-arrow">›</div>
                        <div className="wf-step done">Availability ✓</div><div className="wf-arrow">›</div>
                        <div className="wf-step active">Mode</div><div className="wf-arrow">›</div>
                        <div className="wf-step next">Times</div><div className="wf-arrow">›</div>
                        <div className="wf-step next">Dispatch</div>
                      </div>
                      <div style={{ fontSize: 9, fontFamily: "'Roboto Mono',monospace", color: "#CEB5F8", letterSpacing: ".06em", marginBottom: 7 }}>INTERVIEWERS</div>
                      <div className="panel-member"><div className="pm-dot ok"></div><div style={{ flex: 1 }}><div className="pm-name">Marcus H.</div><div className="pm-role">Hiring Manager</div></div><div className="pm-avail mono">Mon Wed Fri</div></div>
                      <div className="panel-member"><div className="pm-dot ok"></div><div style={{ flex: 1 }}><div className="pm-name">Alex C.</div><div className="pm-role">Technical Lead</div></div><div className="pm-avail mono">Tue Wed Thu</div></div>
                      <div className="panel-member"><div className="pm-dot warn"></div><div style={{ flex: 1 }}><div className="pm-name">Sam W.</div><div className="pm-role">CTO</div></div><div className="pm-conflict mono">! Blocked Thu</div></div>
                      <div className="slots-section">
                        <div className="slots-label mono">2 MUTUAL WINDOWS FOUND</div>
                        <div className="slot-item sel"><div className="slot-day">Wed Jan 22 · 2:00pm</div><div className="slot-time mono">45 min · selected</div></div>
                        <div className="slot-item"><div className="slot-day">Fri Jan 24 · 10:00am</div><div className="slot-time mono">45 min</div></div>
                      </div>
                      <div className="mode-row"><div className="mode-ico">🎥</div><div className="mode-txt">Google Meet</div><div className="mode-gen mono">link auto-gen ✓</div></div>
                      <button className="sched-btn syne">SEND INVITE → Alex CHEN</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="feature-panel" id="p-comms">
                <div>
                  <div className="fp-agent-tag a3 mono">CANDIDATE COMMUNICATIONS</div>
                  <h3 className="fp-title syne">Keep candidates in the loop.</h3>
                  <p className="fp-desc">Boost employer branding by never ghosting on candidate follow-up or updates.</p>
                </div>
                <div>
                  <div className="mc">
                    <div className="mc-hdr"><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-dot"></div><div className="mc-ttl mono">Comms Bot · 4 Rejection Drafts Ready</div></div>
                    <div className="mc-body">
                      <div className="stale-warn">
                        <span style={{ fontSize: 13 }}>⚠️</span>
                        <span className="stale-warn-txt">Jordan Kim · 8 days without a status update</span>
                        <span className="stale-warn-cta">Send update →</span>
                      </div>
                      <div className="comms-type-bar">
                        <div className="ct-chip active-rej">REJECTION · 4</div>
                        <div className="ct-chip off">OFFER · 1</div>
                        <div className="ct-chip off">CONFIRM · 2</div>
                      </div>
                      <div className="email-draft">
                        <div className="email-hdr">
                          <div style={{ flex: 1 }}><div className="email-to">Jordan Kim</div><div className="email-subj">Re: Senior React Engineer Application</div></div>
                          <div className="email-toggle">▲</div>
                        </div>
                        <div className="email-body">
                          <div className="email-body-txt">&quot;Hi Jordan, thank you for taking the time to share your background with us. We were genuinely impressed by your work on distributed systems…&quot;</div>
                          <button className="copy-btn mono">COPY EMAIL</button>
                        </div>
                      </div>
                      <div className="email-draft">
                        <div className="email-hdr">
                          <div style={{ flex: 1 }}><div className="email-to">Marcus Webb</div><div className="email-subj">Re: Your Application - Senior React Engineer</div></div>
                          <div className="email-toggle">▼</div>
                        </div>
                      </div>
                      <div className="email-draft">
                        <div className="email-hdr">
                          <div style={{ flex: 1 }}><div className="email-to">Ayla Torres</div><div className="email-subj">Re: Application Update</div></div>
                          <div className="email-toggle">▼</div>
                        </div>
                      </div>
                      <button className="send-all-btn syne">SEND ALL 4 EMAILS</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          <div className="pcar-dots">
            {["Intelligent Screening", "Evidence-based Scoring", "Job Description Builder", "Hiring tools", "Score Transparency", "Interview Scheduling", "Candidate Communications"].map((label, i) => (
              <button
                key={i}
                className={`pcar-dot${activeIdx === i ? " active" : ""}`}
                aria-label={label}
                onClick={() => setActiveIdx(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
