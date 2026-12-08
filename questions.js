const QUESTIONS = [
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "Before induction, a clinician plans to scan a patient with uncertain fasting status. Which statement best defines a focused question for this examination?",
    "options": {
      "A": "Can the gastric antrum be identified and its contents characterized in the required positions?",
      "B": "Is the stomach empty, so that aspiration cannot occur during induction?",
      "C": "Can a complete abdominal survey be finished before the surgical team is ready to proceed to incision?",
      "D": "What is the exact volume of fluid in the entire gastrointestinal tract of this patient?"
    },
    "answer": "A",
    "explanation": "Declaring the stomach empty and aspiration impossible asks the image for a prediction it cannot make. A complete abdominal survey is a comprehensive examination, not a focused one. Total gastrointestinal fluid volume is beyond what a focused gastric view can measure.",
    "id": 1
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A clinician scanning for a gastric antrum cannot distinguish it from bowel and the standard landmarks are unavailable. What is the correct report?",
    "options": {
      "A": "No gastric contents seen, so the stomach is likely empty and rapid sequence precautions can be relaxed.",
      "B": "Normal gastric examination with an unremarkable antrum seen at the usual landmark neighborhood, so routine precautions apply.",
      "C": "Nondiagnostic study, because the antrum was not identified, with fasting uncertainty preserved.",
      "D": "Limited negative study that still supports proceeding with a standard induction and no change in the plan."
    },
    "answer": "C",
    "explanation": "Writing that no contents were seen turns missing evidence into a negative result. Calling the antrum normal claims a view that was never obtained. Calling the study a limited negative still treats absent landmarks as reassurance.",
    "id": 2
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A treating anesthesiologist uses a handheld device in a preoperative bay to answer one defined question. Which description fits this examination?",
    "options": {
      "A": "Comprehensive echocardiography, because modern handheld devices give the same quantification as cart-based systems do.",
      "B": "Consultative imaging, because the examination took place outside the main imaging department.",
      "C": "A screening survey of every organ system, performed so that no incidental finding is missed.",
      "D": "Focused POCUS, because the treating clinician acquires, interprets, and integrates one defined question."
    },
    "answer": "D",
    "explanation": "Device size does not make an examination comprehensive, which needs broader acquisition, added modalities, and specialist interpretation. Consultative imaging is defined by workflow and scope, not by room. A survey of every organ system abandons the defined question that makes an examination focused.",
    "id": 3
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "After a procedure with pericardial bleeding risk, one subcostal view shows no effusion, but hypotension continues. What is the best next step?",
    "options": {
      "A": "Report no pericardial effusion and attribute persistent hypotension to excessive anesthetic depth, without obtaining additional echocardiographic windows.",
      "B": "Obtain more windows while resuscitation continues, reporting that no effusion was demonstrated in the available views.",
      "C": "Wait and repeat the same subcostal view later, before taking any other diagnostic action.",
      "D": "Conclude that tamponade is excluded, because the single subcostal view was technically clear."
    },
    "answer": "B",
    "explanation": "One view cannot exclude a small or loculated collection, so reporting no effusion overstates a weak negative. Repeating the same view later reproduces the same uncertainty and delays care. A clear single view says nothing about the rest of the pericardium.",
    "id": 4
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A report states: \"Right anterior scanned site, pleural sliding not visualized, no B-lines.\" Which interpretation stays within scope?",
    "options": {
      "A": "The pattern is abnormal locally but is not diagnostic of pneumothorax without other signs.",
      "B": "This confirms a right pneumothorax and justifies immediate needle decompression regardless of the clinical picture.",
      "C": "The pattern also proves the left lung is normal, because the right-sided examination was positive.",
      "D": "This finding is a definitive sign of cardiogenic pulmonary edema in the right hemithorax of this patient."
    },
    "answer": "A",
    "explanation": "A single absent sign is not a full diagnosis, so confirming pneumothorax and decompressing on that alone overreaches. Findings at one site say nothing about the opposite lung. B-lines are an artifact pattern, and here none were seen, so the edema claim has no support.",
    "id": 5
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A well-performed anterior lung examination shows bilateral sliding and A-lines, yet a newly intubated patient stays profoundly hypoxemic. What does this scenario most clearly illustrate?",
    "options": {
      "B": "Technical success can be mistaken for diagnostic completeness, so the differential must be reopened.",
      "A": "Bilateral sliding proves the endotracheal tube is correctly positioned and the cause is cardiac.",
      "C": "The examination was negative, so no further evaluation of oxygenation is required in this patient.",
      "D": "Lung ultrasound is unreliable in ventilated patients and should be omitted from the assessment of hypoxemia."
    },
    "answer": "B",
    "explanation": "Sliding at anterior zones does not confirm tube position or assign a cardiac cause. A negative focused study does not end the evaluation when physiology is severe. The study answered a narrow question well, which does not make the method unreliable.",
    "id": 6
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A study is technically sharp, but the gastric antrum landmarks are absent. Which statement about adequacy is most accurate?",
    "options": {
      "A": "Sharp image quality establishes adequacy for any conclusion that is drawn about the stomach.",
      "B": "Adequacy is judged only by gain and depth settings, independent of the specific claim being made.",
      "C": "Adequacy must be judged for each organ, but never for each separate conclusion drawn.",
      "D": "Adequacy belongs to the claim, and a sharp image can still show the wrong anatomy."
    },
    "answer": "D",
    "explanation": "Sharpness does not prove the correct structure is shown. Gain and depth are only part of technical sufficiency; identity and sampling also matter. Adequacy is judged per conclusion, since one study can support a narrow claim and fail a broader one.",
    "id": 7
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "Focused cardiac imaging shows reduced global ventricular motion in a patient with major bleeding and a recent ventilation change. What is the most appropriate approach?",
    "options": {
      "A": "Treat the dramatic image as the complete explanation and ignore bleeding and ventilation effects.",
      "B": "Disregard the finding, because reduced motion cannot be real after a ventilation change.",
      "C": "Keep competing contributors active and address them, reassessing under comparable conditions.",
      "D": "Attribute the hypotension to primary cardiac failure and stop evaluating other causes."
    },
    "answer": "C",
    "explanation": "A real finding can matter without being the sole mechanism, so treating it as complete causality is premature closure. Dismissing a valid observation is also an error. Stopping the search for other causes ignores hemorrhage and ventilation effects that fit the timeline.",
    "id": 8
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "Which documentation entry best follows focused POCUS practice?",
    "options": {
      "A": "Normal POCUS, patient is safe, no risk of aspiration or deterioration, and images saved to the cart for review.",
      "B": "Heart is dry, lungs are wet, squeeze is good, and no further imaging is needed.",
      "C": "Comprehensive echocardiogram performed at the bedside with normal findings throughout.",
      "D": "Question, views obtained and missed, quality grade, described finding, and integration or escalation recorded."
    },
    "answer": "D",
    "explanation": "Absolutes such as \"normal\" and \"no risk\" exceed what a focused study supports. Shorthand such as \"dry,\" \"wet,\" and \"good squeeze\" loses anatomy, conditions, and scope. Calling a focused study comprehensive misstates its breadth.",
    "id": 9
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A clinician finds an unexpected abnormality outside the original question in a stable patient. What is the best response?",
    "options": {
      "A": "Ignore it because it falls outside the original question, since the focused examination is complete.",
      "B": "Describe it without an unsupported diagnosis, tell the responsible team, and arrange follow-up while continuing.",
      "C": "Convert the study into a full comprehensive report and assign a likely histologic cause to it.",
      "D": "Delay the planned anesthetic until a formal comprehensive study is completed for this hemodynamically stable patient today."
    },
    "answer": "B",
    "explanation": "Incidental does not mean unimportant, so ignoring it risks missed disease. Assigning a cause from a focused image overreaches and silently changes the scope. Delaying every anesthetic is disproportionate and ignores the urgency of the actual decision.",
    "id": 10
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "Why is the phrase \"normal POCUS\" discouraged in a report?",
    "options": {
      "A": "Because focused studies cannot ever show a normal finding in any structure they examine.",
      "C": "Because normal applies only to defined targets, views, and conditions in an adequate study.",
      "B": "Because any valid report must use the word abnormal at least once somewhere in the text.",
      "D": "Because the word normal is reserved for formally credentialed comprehensive imaging reports only."
    },
    "answer": "C",
    "explanation": "Focused studies can show normal patterns when adequate views are obtained. The reason for caution is breadth, which a single label hides. No rule requires a report to contain the word abnormal, and the term is not reserved for any credential.",
    "id": 11
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "An anesthesiologist repeats a gastric scan after the patient drinks clear fluid. Which principle applies?",
    "options": {
      "A": "The earlier conclusion remains valid, because archived images prove the stomach state indefinitely.",
      "B": "A conclusion has a useful lifespan, so a scan before oral intake may not describe the stomach now.",
      "C": "Serial scanning is invalid unless it is repeated at a fixed universal interval.",
      "D": "Only the operator who obtained the first scan may interpret the repeat."
    },
    "answer": "B",
    "explanation": "Archived images prove what was seen at a recorded moment, not that physiology is unchanged. There is no universal re-scan clock; repeat timing depends on clinical change and the decision at stake. Different operators may compare studies, though differing technique should be noted.",
    "id": 12
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A clinician keeps searching for the gastric antrum while oxygenation worsens and the airway plan is already urgent. What is the best action?",
    "options": {
      "A": "Continue scanning until a clear antral image is finally obtained, whatever the oxygen saturation does.",
      "B": "Ask a second operator to keep searching for the antrum while the airway is left unsecured for now.",
      "C": "Stop scanning, secure the airway with the safer strategy, and image later only if it changes care.",
      "D": "Document a negative gastric study and proceed with a standard induction as planned."
    },
    "answer": "C",
    "explanation": "Persistence delays treatment and rewards the wrong priority. Leaving the airway unsecured while another person scans repeats the same error. Documenting a negative study turns an indeterminate image into false reassurance.",
    "id": 13
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A patient with obesity has a phased-array cardiac view where the far field is dark but the near field looks normal. Raising overall gain brightens everything, including noise. What is the best next step?",
    "options": {
      "A": "Apply a small time-gain adjustment at depth, or lower the frequency if needed",
      "B": "Raise overall gain further until the far field matches the brightness of the superficial near field",
      "C": "Widen the sector so that more of the far field is sampled in every frame",
      "D": "Add several focal zones so the deep tissue receives more transmitted energy"
    },
    "answer": "A",
    "explanation": "Dark deep tissue with a normal near field reflects depth-dependent attenuation, so a targeted depth adjustment or a lower frequency addresses the cause. Raising overall gain brightens noise and superficial tissue along with the target. Widening the sector lowers frame rate and does not restore deep signal. Extra focal zones refine lateral detail at chosen depths and also lower frame rate, without adding penetration.",
    "id": 14
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "At the bedside you must pick a transducer for a superficial pleural line and vessel imaging in a thin patient. Which choice best matches the target?",
    "options": {
      "A": "A phased-array probe, because its small sector fits between the ribs for thoracic questions",
      "B": "A curvilinear probe, because its wide abdominal field suits superficial structures well too",
      "C": "A high-frequency linear probe, because it resolves superficial structures finely",
      "D": "A low-frequency probe, because it always gives the sharpest superficial detail available"
    },
    "answer": "C",
    "explanation": "A high-frequency linear transducer has a broad near-field footprint and the shortest wavelengths, which suit superficial pleura and vessels. The phased-array probe is built for intercostal cardiac windows and does not give the finest superficial detail. The curvilinear probe favors a wide, deeper abdominal field. A low-frequency beam penetrates well but resolves fine superficial structure poorly.",
    "id": 15
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A clinician sees an apparently floating echo inside an anechoic gastric antrum. Gain is high. What sequence best tests whether this is real content?",
    "options": {
      "A": "Increase gain to brighten the echo, then document it as particulate material in the fluid",
      "B": "Reduce gain, adjust focus, and rescan from another plane",
      "C": "Switch to a higher frequency and keep the same plane to confirm the finding",
      "D": "Freeze the image and apply brightness changes until the echo outline becomes sharp"
    },
    "answer": "B",
    "explanation": "Echoes inside fluid can come from excess gain, side lobes, or beam thickness, so the test is to lower gain, move the focus, and look in another plane. Brightening the echo only reinforces a possible artifact. A different frequency in the same plane does not challenge the geometry. Freeze-frame adjustments cannot reveal whether the echo was acquired from real tissue.",
    "id": 16
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "An examiner wants to judge mitral leaflet motion on a cine that looks jerky. Which combination most directly improves temporal resolution?",
    "options": {
      "A": "Increase depth and add focal zones so each frame contains more spatial information and finer detail",
      "B": "Increase persistence so that successive frames are blended into a smoother picture",
      "C": "Raise overall gain to make the leaflets brighter against the surrounding blood pool",
      "D": "Reduce unnecessary depth and sector width, keeping enough anatomy to preserve orientation"
    },
    "answer": "D",
    "explanation": "Frame rate improves when the system draws fewer lines and waits for echoes from a shorter distance, so trimming depth and sector width helps while keeping landmarks. More depth and focal zones lower frame rate. Persistence smooths noise but blurs rapid events. Gain changes brightness only and has no effect on how often frames are produced.",
    "id": 17
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A learner increases overall gain and states that this raises the acoustic energy delivered to the patient, so it should be minimized for safety. What is the correct teaching?",
    "options": {
      "A": "Gain changes display only, and acoustic output is a separate control governed by ALARA",
      "B": "Gain and output are the same control on most machines, so both follow ALARA equally",
      "C": "Gain raises transmitted power only when frequency is high, so keep gain low in the near field",
      "D": "Gain affects safety only in Doppler modes, so it is irrelevant in two-dimensional imaging"
    },
    "answer": "A",
    "explanation": "Receiver gain amplifies returning signals and does not change transmitted acoustic power, whereas acoustic output is a separate acquisition control that ALARA governs. Treating them as one control confuses display and acquisition. Frequency does not link gain to transmitted power. Gain has no special safety role in Doppler, and the claim leaves out the actual output control.",
    "id": 18
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A deep, dark region lies behind a bright rib surface and the clinician suspects missing tissue. Which interpretation is best supported by the physics?",
    "options": {
      "A": "Anechoic fluid has collected there, which explains why nothing returns from the region",
      "B": "Posterior enhancement from a fluid-filled space is making the tissue behind it appear absent",
      "C": "Mirror artifact has duplicated the rib, which removes echoes from the area beneath it",
      "D": "Acoustic shadowing from the strongly reflecting rib is hiding whatever lies behind it"
    },
    "answer": "D",
    "explanation": "Bone reflects and attenuates sound, leaving reduced signal behind it, which is shadowing, and the anatomy behind is unseen rather than absent. Fluid would transmit sound and produce brighter, not darker, deep tissue. Posterior enhancement is a brighter far field behind a low-attenuation space. Mirror artifact duplicates a structure across a reflector and does not erase the region below it.",
    "id": 19
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A suspected tendon tear appears as a dark area that nearly disappears when the probe is rocked to perpendicular. What is the most likely explanation?",
    "options": {
      "A": "Anisotropy, because the tissue returns fewer echoes off axis",
      "B": "Posterior enhancement from fluid, which changes the region's brightness as the angle changes",
      "C": "Doppler aliasing, in which velocity exceeds the selected scale and creates a false dark zone",
      "D": "Reverberation between two interfaces, which repeats the tendon at deeper positions"
    },
    "answer": "A",
    "explanation": "A dark area that fades when the beam becomes perpendicular fits anisotropy, an angle-dependent loss of echoes from fibrous tissue. Posterior enhancement describes a bright far field and does not depend on rocking. Aliasing is a Doppler velocity effect and is not a dark grayscale area. Reverberation creates repeating lines at regular depths and does not produce a dark patch.",
    "id": 20
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A trainee optimizes depth, gain, and focus on a cardiac image, but the probe marker is pointed the wrong way. What is the consequence?",
    "options": {
      "A": "The settings remain valid, since orientation affects only the labeling of a stored clip afterward",
      "B": "Gain compensation will automatically correct the reversed plane during later image processing steps",
      "C": "A clearer image of the wrong plane, so orientation must come first",
      "D": "Focus placement is unaffected, so only the choice of depth needs to be repeated"
    },
    "answer": "C",
    "explanation": "Optimizing a reversed or incorrect plane produces a sharper wrong image, which is why orientation is checked before depth, gain, and focus. Orientation affects interpretation, not just labeling. Gain compensation cannot repair geometry. Focus and depth both refer to anatomy in the displayed plane, so they would also need to be redone once the plane is corrected.",
    "id": 21
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A lung ultrasound preset has strong spatial compounding and harmonics enabled, and the expected horizontal artifact lines look faint. What is the best response?",
    "options": {
      "A": "Accept the faint lines as normal and record the absence of the pleural sign",
      "B": "Increase overall gain until the lines match the brightness of the pleura, since faint lines mean low signal",
      "C": "Rely on the preset name, since a lung preset is designed to preserve every sign",
      "D": "Compare with these features reduced, because processing can suppress artifacts the sign depends on"
    },
    "answer": "D",
    "explanation": "Compounding and harmonics can alter or suppress the reverberation patterns that lung signs rely on, so the image should be compared with those features reduced. Declaring the sign absent from a processed image is premature. Gain changes brightness and cannot restore a suppressed artifact. Preset names do not guarantee identical behavior between machines or for a specific sign.",
    "id": 22
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A clinician places an M-mode cursor through an IVC that translates with respiration, then reports a precise measurement. What is the main concern?",
    "options": {
      "A": "The cursor may have left the target as it moved, so the tracing measures error precisely",
      "B": "M-mode cannot be used on pulsatile vessels, so a different mode is required for any measurement",
      "C": "The tracing is valid because M-mode corrects for tissue translation automatically",
      "D": "The measurement needs a higher frame rate only, and alignment of the line is irrelevant"
    },
    "answer": "A",
    "explanation": "M-mode samples one line, so if the vessel moves off that line the tracing measures a different structure with great precision. The first step is to identify the anatomy in two dimensions and keep the cursor aligned, or use a two-dimensional cine if it cannot be kept aligned. M-mode can be used on vessels. It has no automatic correction for translation, and alignment is the key issue.",
    "id": 23
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A repeat scan after treatment shows a smaller, brighter-looking cavity. The first scan used a different preset, depth, and gain. How should the change be interpreted?",
    "options": {
      "A": "As a physiologic response, since the later image looks sharper and more convincing overall",
      "B": "As a measurement error that invalidates any later scan performed on that same patient",
      "C": "As uncertain, because mismatched settings may explain it",
      "D": "As proof of improvement, because a smaller cavity on screen means less cavity volume"
    },
    "answer": "C",
    "explanation": "When serial images differ in depth, gain, preset, or focus, the apparent change may reflect the settings, so confidence drops and matching images should be reacquired or the mismatch documented. Sharper appearance is not physiologic evidence. Mismatched settings do not invalidate every later scan, only the comparison. A smaller screen size can result from a different depth setting alone.",
    "id": 24
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "In the stomach, a clinician finds that the antrum is partly cropped at the bottom of the screen and the aorta is not visible. Which action addresses the problem?",
    "options": {
      "A": "Reduce the depth further to magnify the antrum and exclude the deeper landmark structures",
      "B": "Increase depth to include the antrum and its identifying landmark",
      "C": "Decrease the frequency to the lowest available setting and leave the depth unchanged",
      "D": "Narrow the sector so the scan lines concentrate on the cropped portion of the antrum"
    },
    "answer": "B",
    "explanation": "Insufficient depth can crop the very structure and landmarks needed for identity, so depth should be increased until the target and the deeper landmark are included. Reducing depth makes the crop worse. Frequency alone does not move the screen boundary. Narrowing the sector does not extend the field downward, and it removes lateral context.",
    "id": 25
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "Two machines have presets with the same name, and a clinician plans to use the same technique on both without checking. What is the safest approach?",
    "options": {
      "A": "Assume identical behavior, since manufacturers standardize presets by organ system and mode",
      "B": "Skip the orientation check, since the marker is on the same side on both",
      "C": "Use automated one-touch optimization, which verifies the anatomy on both machines",
      "D": "Rebuild a familiar image and confirm marker mapping, depth units, and clip storage"
    },
    "answer": "D",
    "explanation": "Presets can differ in frequency, harmonics, persistence, and processing, so the safe approach is a deliberate rebuild with confirmation of orientation, depth units, and clip storage. Presets are not standardized across makers. Orientation conventions must be checked on each machine. Automated optimization does not verify anatomical identity or whether the question is answered.",
    "id": 26
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient is scanned in the recovery area on an unfamiliar machine. A pleural finding appears right-sided on the screen. What should the operator do before reporting it?",
    "options": {
      "A": "Report the finding as right-sided because the anatomy looks plausible and the image quality is good.",
      "B": "Relabel the image after the scan once the display convention has been looked up elsewhere.",
      "C": "Touch one known edge of the probe and confirm which screen side responds.",
      "D": "Repeat the scan using a different preset so the display convention can be compared."
    },
    "answer": "C",
    "explanation": "Touching a known side of the probe confirms the link between marker and screen on this particular machine. Reporting on plausibility trusts habit, which an unfamiliar display can reverse while the image still looks normal. Relabeling afterward cannot repair a decision made from a wrong side. Changing the preset does not test the marker relationship at all.",
    "id": 27
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "Which description of a view is most reproducible when it is handed to another operator using a different machine?",
    "options": {
      "A": "Marker cephalad in a parasagittal epigastric plane, with the liver deep to the probe.",
      "B": "The liver is on the left of the screen in the standard cardiac layout.",
      "C": "A clear upper abdominal view that matches the usual image the department saves for its quality archive.",
      "D": "The same appearance as the last scan, with identical depth and gain settings."
    },
    "answer": "A",
    "explanation": "Naming the marker direction, the anatomical plane, and the window gives a statement that survives a change of machine. Screen position alone depends on a convention that may differ between devices or specialties. A view matched to a usual image carries no anatomical statement. Depth and gain settings describe the machine, not the plane that was sampled.",
    "id": 28
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "During a serial series of scans, an operator notices the shoulder is abducted and the wrist deviated while watching the screen. What is the best correction?",
    "options": {
      "A": "Grip the probe more tightly so the wrist stays stable during each clip.",
      "B": "Complete the series quickly so the strain is short and the posture is soon over.",
      "C": "Accept the posture because short examinations carry little ergonomic risk for the operator.",
      "D": "Move the screen and patient closer, then keep the elbow near the torso."
    },
    "answer": "D",
    "explanation": "Repositioning the screen and patient brings the arm back toward a neutral position, which addresses the cause of the strain. A tighter grip raises force and fatigue. Finishing quickly leaves the setup unchanged, and repetition concentrates load. Short examinations are not exempt from ergonomic risk, and pain should prompt a change in setup.",
    "id": 29
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A probe was used on clean, intact skin only and has a visible film of gel. Which pathway fits its contact?",
    "options": {
      "A": "High-level disinfection with a single-use cover applied on every future examination.",
      "B": "Clean the gel away, then perform low-level disinfection with a compatible method.",
      "C": "Wipe off the gel and return the probe once it looks visibly clean.",
      "D": "Sterilize the probe before reuse because gel residue counts as contamination."
    },
    "answer": "B",
    "explanation": "An external probe on intact skin is a noncritical device, so cleaning followed by low-level disinfection fits its contact. High-level disinfection belongs to semicritical contact such as mucosa or an operative field. Visual cleanliness does not set the level. Gel residue is removed by cleaning and does not move the device into a sterile category.",
    "id": 30
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A transducer was covered for a procedure near an open wound, and the cover appears intact on removal. What is the appropriate next step?",
    "options": {
      "A": "Return the probe to routine use because an intact cover prevented any exposure to blood or secretions.",
      "B": "Inspect the cover, clean the probe, and apply the disinfection its contact requires.",
      "C": "Rinse the lens with water and store the probe in its usual holder.",
      "D": "Discard the cover and disinfect only the lens, since the handle stayed covered."
    },
    "answer": "B",
    "explanation": "A cover reduces contamination but may fail, so the probe is cleaned and disinfected according to its actual contact. Treating an intact-looking cover as proof of no exposure skips required reprocessing. Water rinsing does not disinfect. Treating only the lens ignores the handle and cable, which may have been contaminated during removal.",
    "id": 31
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "Which finding on a documentation audit most clearly shows that a note overstates what was acquired?",
    "options": {
      "A": "The note lists the transducer and the position used for the examination.",
      "B": "The note records a limited examination and names the view that was missing.",
      "C": "The note records the operator and the time the images were stored.",
      "D": "The note claims a required view, but no supporting image can be retrieved."
    },
    "answer": "D",
    "explanation": "A claimed view with no retrievable image means the record and the archive disagree, which makes the claim unauditable. Listing the probe and position is a normal acquisition entry. Naming a missing view is the correct way to record a limitation. Operator and time are provenance fields and are expected in a complete note.",
    "id": 32
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A dynamic sign was seen during a resuscitation, but no clip was saved. How should this be documented?",
    "options": {
      "A": "State that the sign received normal image review, since it was seen at the bedside.",
      "B": "Omit the sign from the record because it cannot be proven without a clip.",
      "C": "Save a single still image and describe the motion as if it had been recorded.",
      "D": "Document the constraint and the finding as an observation, then reacquire if still relevant and safe."
    },
    "answer": "D",
    "explanation": "Recording the constraint and presenting the finding as an observation, with reacquisition when it is safe, keeps the record honest. Claiming image review that did not happen misleads later readers. Leaving the finding out discards clinically useful information. A still cannot show motion, and describing it as a recording overstates the archive.",
    "id": 33
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "The network fails during an emergency scan and images exist only on the machine. Which action best protects the record?",
    "options": {
      "A": "Photograph the screen with a personal phone so a copy exists outside the machine, then delete the device images.",
      "B": "Delete the temporary images once the clinical note has been completed.",
      "C": "Use the approved downtime process, record the temporary identifier, and reconcile when service returns.",
      "D": "State in the note that the images were archived, since they exist on the device."
    },
    "answer": "C",
    "explanation": "The approved downtime process with a recorded temporary identifier allows later reconciliation without placing the study under another patient. Personal photography creates an ungoverned copy. Deleting images before transfer is verified destroys the evidence. Saying the images are archived is untrue when they remain on a temporary device.",
    "id": 34
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "An incomplete scan ends because the patient cannot be turned. The pleural line on the right was seen without sliding, and no lateral views were obtained. What is the best wording?",
    "options": {
      "A": "Lung scan limited, no further comment needed because the result is probably negative.",
      "B": "Right anterior sliding absent, limited by positioning; pneumothorax neither excluded nor confirmed.",
      "C": "Right pneumothorax confirmed on the basis of absent sliding at one anterior site, so decompression should follow.",
      "D": "Normal lung examination apart from the position the patient was in."
    },
    "answer": "B",
    "explanation": "The note keeps the observation and its boundary, so the next operator knows what remains unanswered. A generic limited statement hides what is limited and invites reading limited as negative. Confirming pneumothorax from one site goes beyond the evidence. Calling the study normal ignores the missing lateral views.",
    "id": 35
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "Which situation requires the operator to stop the scan until the issue is corrected?",
    "options": {
      "A": "The machine is on the left of the bed while the operator prefers the right side.",
      "B": "The screen is slightly below the line of sight for a short examination.",
      "C": "The probe cable is a little longer than the operator would like.",
      "D": "The active record on the machine belongs to a different patient."
    },
    "answer": "D",
    "explanation": "A mismatched patient record fails the identity gate, and images saved under it create a separate safety risk, so scanning stops until it is corrected. A preferred side, a slightly low screen, or a long cable are ergonomic annoyances that can be adjusted without halting care.",
    "id": 36
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A disinfectant is unavailable for a semicritical probe, and a colleague suggests an unlabeled chemical already in the room. What is the safest response?",
    "options": {
      "A": "Use the chemical briefly, since urgency allows a shorter exposure time.",
      "B": "Quarantine the probe and obtain an approved reprocessing pathway before reuse.",
      "C": "Use a lower level of disinfection so the probe returns to service sooner, since the cover stayed intact.",
      "D": "Wipe the probe and cover it, because a cover offsets the missing product."
    },
    "answer": "B",
    "explanation": "Quarantine with an approved pathway avoids unverified chemicals, concentrations, and exposure times that may injure patients, staff, or equipment. Urgency may change equipment choice but does not make an incompatible process safe. A lower disinfection level fails the semicritical requirement. A cover does not replace reprocessing.",
    "id": 37
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "An operator presses firmly to image a deep target and sees a small, slit-like inferior vena cava. What is the best next step?",
    "options": {
      "A": "Record the diameter immediately because firm contact gives the sharpest edges and the most reproducible measurement.",
      "B": "Increase gain so the vessel walls appear brighter before measuring.",
      "C": "Release pressure, reacquire with light contact, and check whether the vessel expands.",
      "D": "Describe the vein as collapsed because the lumen looks narrow on the screen."
    },
    "answer": "C",
    "explanation": "Pressure compresses veins and narrows the vessel, so releasing it tests whether the appearance was manufactured by the operator. Measuring under firm pressure records an artifact. Gain changes brightness, not vessel size. Calling the vein collapsed from a compressed image risks a wrong volume conclusion.",
    "id": 38
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "An operator finds a recurrent dropout in the same image sector on two different patients using the same probe. What does this most likely indicate?",
    "options": {
      "A": "A technical defect to document and report so the probe leaves service.",
      "B": "A true finding that should be noted as a shadow in both patients.",
      "C": "An orientation error that is fixed by rotating the probe marker.",
      "D": "Normal variation in patients that does not need any follow-up or reporting to the device service."
    },
    "answer": "A",
    "explanation": "A defect that follows the equipment across patients points to probe or cable damage, which should be documented and the device removed so it is not misread as anatomy. The same dropout in two patients is unlikely to be anatomy. Rotating the marker changes plane, not a failing element. Ignoring it risks repeated misinterpretation.",
    "id": 39
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "After induction, a patient becomes hypoxemic. Waveform capnography is present. The operator applies the probe and completes a limited right anterior lung view that shows sliding. The left chest is under a dressing. What is the most accurate statement?",
    "options": {
      "A": "The study is limited; left-lung ventilation and tube depth remain unconfirmed.",
      "B": "Bilateral ventilation is confirmed because the right side shows sliding and capnography is present.",
      "C": "The left side has absent sliding and a left pneumothorax should be assumed and treated.",
      "D": "The scan is negative for pulmonary causes, so attention should move to the cardiac domain."
    },
    "answer": "A",
    "explanation": "Sliding on one side and a capnogram show that the tube is in the airway and that one lung is moving, not that both lungs are inflated. A view blocked by a dressing is nondiagnostic, which differs from an absent-sliding finding, so a pneumothorax should not be assumed from it. Declaring pulmonary causes excluded after sampling one site is an unsupported expansion of a limited study.",
    "id": 40
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A surgeon asks for \"a quick echo\" in a patient whose blood pressure fell after positioning. Which indication best follows the workflow?",
    "options": {
      "A": "Complete the standardized cardiac protocol first, quantifying every chamber and valve, then judge afterward which findings might matter.",
      "B": "Look for a large pericardial effusion, marked global ventricular dysfunction, or right-heart stress in adequate focused views.",
      "C": "Examine every domain in sequence so that no possible cause of hypotension is missed by the study.",
      "D": "Assess the inferior vena cava alone and use its size to select the fluid volume."
    },
    "answer": "B",
    "explanation": "Running a memorized protocol before defining the question is protocol-first thinking and may not address the uncertainty at hand. Surveying every domain adds time and incidental findings without a decision purpose. A single inferior vena cava appearance does not establish fluid responsiveness or a volume to give.",
    "id": 41
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A team member describes a clip as showing \"right-heart pressure stress.\" The image shows an enlarged right ventricle in two views, reduced free-wall motion, and systolic septal flattening. In the workflow, \"right-heart pressure stress\" is best classified as which of the following?",
    "options": {
      "A": "A direct observation that needs no further integration with other clinical information.",
      "B": "A treatment action that should be started immediately at the bedside.",
      "C": "A pattern supported by the observations, needing wider context before action.",
      "D": "An etiologic diagnosis that identifies the specific mechanism of the deterioration."
    },
    "answer": "C",
    "explanation": "The enlarged ventricle, reduced wall motion, and septal flattening are the observations. Starting treatment is an action that depends on ventilation, obstruction, and other clinical context. A pattern does not name the cause, so calling it an etiologic diagnosis overstates what the images can show.",
    "id": 42
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "During active resuscitation after induction, saturation and pressure are falling. A colleague suggests starting with a gastric examination because the probe is ready. What is the best response?",
    "options": {
      "A": "Begin with the gastric view, since it is quick and can be completed while compressions are paused.",
      "B": "Acquire the single view most likely to show a decisive reversible cause while treatment continues in parallel.",
      "C": "Defer all scanning until compressions end and the patient is hemodynamically stable, then complete a four-domain survey.",
      "D": "Scan each domain for ten seconds, which is the standard time defining an adequate examination."
    },
    "answer": "B",
    "explanation": "Gastric imaging rarely belongs at the front of oxygenation or circulatory rescue unless it alters the airway plan. Delaying all scanning until stability discards the value of a decisive early view. No universal number of seconds defines an adequate examination, so a fixed timer cannot set the standard.",
    "id": 43
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A rapid right anterior lung view is obtained, but the lateral and posterior zones were not visible and only one site was assessed. The note reads \"no pneumothorax.\" What is the best correction?",
    "options": {
      "A": "State \"no pneumothorax\" because rapid scans in urgent care are accepted as negative.",
      "B": "Delete the lung result because a single site cannot support any statement.",
      "C": "Report the finding as an adequate negative, since sliding was seen at the one scanned site.",
      "D": "Localize the conclusion to the scanned site and call the study limited."
    },
    "answer": "D",
    "explanation": "Urgency narrows the claim but does not lower the standard for a negative conclusion. Sliding at one site is a valid local finding, so it should be reported with its limits rather than removed. Calling it an adequate negative for the whole hemithorax misses the zones and sign combination that were not examined.",
    "id": 44
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "After a ventilator change, the operator wants to judge whether the intervention helped. Which approach best supports a valid comparison?",
    "options": {
      "A": "Repeat the same view with comparable position, respiratory phase, and settings, and record any difference.",
      "B": "Acquire the best-looking image available regardless of plane, since quality matters most for comparison.",
      "C": "Wait until the next routine scan, because immediate repeat images are unreliable after a ventilator change.",
      "D": "Compare the new image with a clip from a different position and rely on pressure alone."
    },
    "answer": "A",
    "explanation": "A technically better follow-up image in a different plane can create apparent change that is not physiologic. Waiting for a routine scan removes the link between the intervention and its response. Mixing positions and judging by pressure alone breaks comparability, and a pressure rise does not by itself confirm the proposed mechanism.",
    "id": 45
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "Pressure fails to improve after the first intervention for suspected hypovolemia. A small, vigorous left ventricle was seen earlier. Which next step best fits the workflow?",
    "options": {
      "A": "Repeat the same intervention at a larger dose without further evaluation of the response.",
      "B": "Conclude that the original image was an error and discard the earlier finding.",
      "C": "Accept the unchanged pressure and stop all further assessment of the circulation.",
      "D": "Check delivery and view comparability, then reopen the differential for other causes."
    },
    "answer": "D",
    "explanation": "An absent response should not trigger automatic repetition of the same treatment. The earlier small cavity may have been accurate yet incomplete, so discarding it is premature. Stopping assessment leaves a dangerous alternative unexplored when the expected response did not occur.",
    "id": 46
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "During a laparoscopic case, the cardiac window is poor and the operator has spent a long time adjusting the probe while pressure drifts down. What is the best action?",
    "options": {
      "A": "Continue adjusting until a textbook image is obtained, because a negative requires a perfect view.",
      "B": "Record a clip of the best view and report the heart as normal to move on.",
      "C": "Apply the stop rule: label it limited and change window, operator, or modality.",
      "D": "Withdraw the probe and repeat the same window ten minutes later without notifying anyone."
    },
    "answer": "C",
    "explanation": "Persisting at one window risks task fixation and delays treatment. Calling a poor study normal turns an incomplete examination into a false negative. Silently waiting and repeating leaves the team unaware that the question is unresolved, and silence can be heard as reassurance.",
    "id": 47
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "At the end of a case, the anesthesiologist hands off a patient to the recovery team. Which handoff statement is most appropriate for a lung and cardiac scan done during the case?",
    "options": {
      "A": "\"Echo looked okay, and the lungs were fine, so nothing more is needed.\"",
      "B": "\"Scan was normal; the images are somewhere on the machine if anyone wants them.\"",
      "C": "\"Question, views, limits, and findings are listed, with a repeat view planned after deterioration.\"",
      "D": "\"Lungs and the entire heart were definitively cleared by this scan, so repeat imaging should not be considered.\""
    },
    "answer": "C",
    "explanation": "Vague phrases such as \"looked okay\" or \"scan normal\" hide the target, sampling, and boundary. Saying the lungs and heart were cleared overstates a focused study. A good handoff names what was examined, states the limitation, and gives a trigger for reassessment.",
    "id": 48
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "Two clinicians disagree about whether a pericardial collection is present on the same clip, and the patient is deteriorating. What is the best approach?",
    "options": {
      "A": "Accept the more senior clinician's reading, since hierarchy resolves interpretive conflict between operators at the bedside.",
      "B": "Average the two readings and describe a small collection as the compromise.",
      "C": "Ignore the clip and rely on the monitor trend alone for the decision.",
      "D": "Return to the images, reacquire the discriminating plane, and choose a reversible monitored action."
    },
    "answer": "D",
    "explanation": "Hierarchy does not replace evidence, and an averaged reading has no physiologic meaning. Discarding the clip throws away relevant information that can still guide the decision. Returning to the images and the plane lets the disagreement be resolved or documented while time-critical care continues.",
    "id": 49
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A patient with uncertain fasting status needs an urgent procedure. The supine antrum looks empty, but the right lateral decubitus view cannot be obtained safely. What is the correct handling?",
    "options": {
      "A": "Report the stomach as empty, because the supine view is the more reliable of the two.",
      "B": "Document the seen anatomy and missing position, call it modified, and plan for residual risk.",
      "C": "Merge the supine view with a later view in another position as one standardized study.",
      "D": "Cancel the urgent procedure until a complete two-position study can be performed and the stomach fully characterized."
    },
    "answer": "B",
    "explanation": "A partial study cannot support the standard two-position conclusion, so reassurance from one view is unsupported. Combining views separated by clinical change without recording the interval breaks comparability. Cancelling is not required, since the unresolved uncertainty can be handled in the airway plan.",
    "id": 50
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A team leader asks which of the following changes to a scan is a legitimate consequence of urgency. Which is correct?",
    "options": {
      "A": "Narrowing the claim and dataset while limiting negative statements to what was actually seen.",
      "B": "Replacing the required landmarks with a quicker impression of overall chamber motion.",
      "C": "Reporting a limited view as negative because the clinical situation left no time for a complete study.",
      "D": "Skipping documentation of adequacy because the study was performed during a crisis."
    },
    "answer": "A",
    "explanation": "Dropping the required landmarks changes what can be concluded rather than narrowing the claim to match. A limited view cannot become negative because time was short. Adequacy still needs to be stated even during a crisis, since it defines what the study can support.",
    "id": 51
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "After a left-sided intervention, the operator notes that the repeat image looks clearly better. Which interpretation is most appropriate?",
    "options": {
      "A": "The intervention worked, since a better image shows physiologic recovery.",
      "B": "The better image may reflect improved acoustic access, so physiology needs comparable views.",
      "C": "The earlier study was wrong and should be removed from the record.",
      "D": "No further reassessment is needed because improved image quality is the most reliable measure of response."
    },
    "answer": "B",
    "explanation": "Improved image quality can come from a changed window or position and does not prove physiologic improvement. The earlier study was a legitimate record of its own conditions and should be kept. Image quality is not a complete outcome marker, so reassessment still needs perfusion, pressure, and a comparable view.",
    "id": 52
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "A resident places a curvilinear probe in the epigastrium for a gastric scan in a supine adult. Which landmark pair best frames the antrum?",
    "options": {
      "A": "The left hepatic lobe anteriorly and the aorta posteriorly",
      "B": "The gallbladder anteriorly and the inferior vena cava posteriorly",
      "C": "The anterior abdominal wall alone with the spleen laterally",
      "D": "The left kidney posteriorly and the bladder dome anteriorly"
    },
    "answer": "A",
    "explanation": "The gallbladder and inferior vena cava belong to the right upper quadrant and do not bracket the antrum. The abdominal wall with spleen gives no anterior window or deep depth check. The left kidney and bladder dome are not part of the epigastric neighborhood.",
    "id": 53
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "On a supine epigastric sagittal sweep the screen shows a round dark structure just under the liver, but the aorta is not in the field. What is the best next step?",
    "options": {
      "A": "Classify the contents now, since the dark lumen is clearly fluid",
      "B": "Increase depth and recenter to find the aorta before naming the structure",
      "C": "Reduce gain until the liver looks nearly black for better contrast",
      "D": "Switch to a high-frequency linear probe to sharpen the wall detail of the structure"
    },
    "answer": "B",
    "explanation": "Classifying contents before identity is secure is a premature conclusion, since vessels, gallbladder, and bowel can look dark. Lowering gain until the liver is nearly black erases wall detail. A linear probe improves superficial resolution but loses the deep landmark.",
    "id": 54
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "After turning a patient to the right lateral decubitus position, a round structure appears at the same skin spot as before. What should the operator do first?",
    "options": {
      "A": "Measure it immediately, because it is in the same location",
      "B": "Assume the supine antrum has simply moved and compare areas",
      "C": "Re-find the liver and aorta, then locate the antrum between them",
      "D": "Press harder with the probe to flatten the wall for a clear border"
    },
    "answer": "C",
    "explanation": "Skin location does not define anatomy, and viscera shift with position, so measuring at the same spot may sample a different slice. Assuming the structure moved skips identity checks. Heavier pressure deforms the antrum and changes the apparent area.",
    "id": 55
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "A study shows liver medium gray, the aorta at depth with dark blood, and a complete antral wall. Which statement fits?",
    "options": {
      "A": "The study is nondiagnostic until a second operator repeats it",
      "B": "The study meets the four adequacy checks and can be interpreted within its scope",
      "C": "The image qualifies only if a diameter is measured with calipers before anything else is said",
      "D": "The study is adequate only if Doppler confirms the vessel course"
    },
    "answer": "B",
    "explanation": "A repeat by a second operator is not a requirement when all four checks are met. Measurement is a separate later task, not an adequacy criterion. Doppler is an adjunct for suspected vessel mimics, not a prerequisite for adequacy.",
    "id": 56
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "During an epigastric scan the posterior antral wall is hidden by bright reverberation and shadowing. What is the most appropriate conclusion?",
    "options": {
      "A": "The antrum is empty, since no posterior content is visible in the field of view",
      "B": "The lumen is clear fluid, since the anterior wall is intact",
      "C": "The visible wall defines the whole lumen, so measurement may proceed",
      "D": "The posterior wall is not seen, so the study is limited and should say so"
    },
    "answer": "D",
    "explanation": "Poor transmission does not show emptiness. Assuming the visible anterior wall defines the whole lumen over-reads an incomplete circumference. An incomplete boundary does not support a conclusion about fluid or a valid area trace.",
    "id": 57
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "Why is the right lateral decubitus view added after the supine view?",
    "options": {
      "A": "Liquid becomes more dependent in the antrum, making small volumes more conspicuous",
      "B": "The liver moves away from the antrum, removing the need for an acoustic window altogether",
      "C": "Gas rises into the antrum and makes the wall easier to follow",
      "D": "The aorta rotates into the sagittal plane for easier identification"
    },
    "answer": "A",
    "explanation": "The liver remains the anterior acoustic window after repositioning. Gas in the antrum tends to obscure the wall rather than clarify it. The aorta does not rotate into a better plane with a turn.",
    "id": 58
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "A patient with a thoracic drain and pain cannot be turned. A supine study shows a complete antral wall with the liver and aorta in view. How should it be reported?",
    "options": {
      "A": "As a complete two-position examination, since the supine view is excellent",
      "B": "As nondiagnostic, since RLD was missing and nothing can be said",
      "C": "As a supine-only study with the missing position stated as a limitation",
      "D": "As a modified RLD study, with torso elevation counted as the turn"
    },
    "answer": "C",
    "explanation": "Calling it complete overstates what was done. Calling it nondiagnostic discards a useful, well-identified supine view. Torso elevation is not the validated lateral position and should not be described as RLD.",
    "id": 59
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "An operator sees a smooth, round, dark structure deep to the liver with no gastric wall layers and no aorta in the field. Which maneuver best tests identity?",
    "options": {
      "A": "Follow it in an orthogonal plane for vascular continuity and change with respiration",
      "B": "Raise overall gain until echoes appear inside the lumen and the wall looks uniformly bright",
      "C": "Freeze the largest frame and trace the outline for area",
      "D": "Rely on the round shape and move on to classify its contents"
    },
    "answer": "A",
    "explanation": "Raising gain fills anechoic structures and hides the difference between vessel and fluid. Tracing a frame labels the structure before identity is established. Shape alone is weak evidence and can lead to naming a vessel as antrum.",
    "id": 60
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "The antrum looks elongated and the posterior wall moves in and out of the plane with respiration. What is the best handling?",
    "options": {
      "A": "Trace the largest frame to capture the maximal area",
      "B": "Refine tilt and rotation, and label quantification unavailable if the plane stays oblique",
      "C": "Increase probe pressure to make the cross-section rounder before tracing the outline of the lumen",
      "D": "Report the elongated area as evidence of a large volume"
    },
    "answer": "B",
    "explanation": "Choosing the largest frame biases the result toward overestimation. More pressure distorts the antrum and changes apparent area. An oblique slice elongates the cross-section without adding content, so a larger area does not mean more volume.",
    "id": 61
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "In a thin patient, a high-frequency linear probe gives a crisp antral wall but the aorta is lost. Which action is best?",
    "options": {
      "A": "Accept the study as adequate, because crisp wall detail is the main goal of the examination",
      "B": "Narrow the field further to magnify the antrum",
      "C": "Add heavy pressure to bring the aorta closer to the probe",
      "D": "Lower the frequency or change to a curvilinear transducer to include the deeper landmark"
    },
    "answer": "D",
    "explanation": "Crisp wall detail does not replace the deep identity checkpoint. Narrowing the field removes the landmark relationships further. Heavy pressure deforms the antrum and does not reliably restore the aortic view.",
    "id": 62
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "An anechoic oval structure sits adjacent to the liver edge in the right upper quadrant, with a different long-axis course than the antral neighborhood. Which structure is most likely?",
    "options": {
      "A": "The gallbladder, which needs a sweep to separate it from the antrum",
      "B": "The pancreas, which appears anechoic in thin patients and sits beside the liver edge",
      "C": "The aorta, which lies anterior to the liver",
      "D": "The antrum in its usual position, filled with clear fluid"
    },
    "answer": "A",
    "explanation": "The pancreas is a gray solid organ, not anechoic. The aorta lies deep and posterior, not anterior to the liver. Naming the structure as antrum ignores its different location and long-axis course.",
    "id": 63
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "A reviewer opens an archived gastric study. Which feature makes it most useful for later review?",
    "options": {
      "A": "A magnified lumen with all surrounding structures cropped out",
      "B": "A phone photograph of the screen, cropped to the lumen and saved to the chart record",
      "C": "A native clip showing liver, antrum, and deep landmarks, with position labeled",
      "D": "A single frame chosen as the most reassuring of the sweep"
    },
    "answer": "C",
    "explanation": "A cropped, magnified lumen cannot prove identity. A photograph of the display is not an archived clinical image. A selectively reassuring frame misrepresents the whole examination.",
    "id": 64
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 5,
    "question": "Gas obscures the posterior wall and the aorta is not directly visible, but the full antral wall, liver, and pancreas form a coherent picture. What is the best statement?",
    "options": {
      "A": "The study must be repeated with a high-frequency probe before any finding can be reported",
      "B": "The study is fully adequate, since the antrum is clearly visible",
      "C": "The aorta is absent, so the stomach must be empty",
      "D": "Identity may still be supportable, but confidence is lower and the study may be limited"
    },
    "answer": "D",
    "explanation": "A high-frequency probe worsens penetration and would not recover the aorta. Calling the study fully adequate ignores the missing deep landmark and the hidden wall. An invisible aorta says nothing about gastric content.",
    "id": 65
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "A supine sagittal epigastric view shows the liver and aorta clearly. The antrum is small with walls lying close together and a target-like layered appearance. No dark lumen or bright echoes are seen through a short clip. What is the best classification?",
    "options": {
      "A": "Clear fluid, because the lumen looks dark and holds no bright echoes inside it",
      "B": "Indeterminate, because a collapsed antrum cannot be classified without measuring its cross-sectional area",
      "C": "Empty appearance, supported by an identified antrum with apposed walls and adequate views",
      "D": "Thick content, because the layered wall produces a bright ring around the lumen"
    },
    "answer": "C",
    "explanation": "A dark lumen full of fluid would distend the antrum, which is the opposite of apposed walls. Measuring cross-sectional area is a quantitative step that is not needed to name an empty appearance when identity and adequacy are secure. A layered wall ring is the normal target appearance of a collapsed antrum, not a sign of thick content.",
    "id": 66
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "An adequate supine view of an identified antrum shows apposed walls with no clear fluid. After the patient turns to right lateral decubitus, an equally adequate and comparable view shows a distended anechoic lumen. What grade applies?",
    "options": {
      "A": "Grade 1, because clear fluid appears only after turning to right lateral decubitus",
      "B": "Grade 0, because the supine view is the standard position and showed nothing",
      "C": "Grade 2, because clear fluid seen in either position gives the highest grade",
      "D": "No grade, because fluid appearing only after repositioning is probably a different slice artifact"
    },
    "answer": "A",
    "explanation": "Grade 0 requires no clear fluid in either position, and fluid was seen after turning. Grade 2 requires fluid in both views, but the supine view was clear of fluid. Redistribution into the dependent antrum is expected, and both views were stated to be comparable, so calling the finding an artifact discards a valid result.",
    "id": 67
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "Clear fluid is visible in an adequate right lateral decubitus view. The supine view was never obtained adequately because bowel gas hid the antrum. How should the examination be reported?",
    "options": {
      "A": "Grade 1, since the supine view showed no fluid and the lateral view did",
      "B": "Grade 0, since an incomplete supine study defaults to no fluid being present in the stomach",
      "C": "Grade 2, since fluid in the adequate view implies it was present supine",
      "D": "Clear fluid in the lateral view, with the two-position grade stated as unavailable"
    },
    "answer": "D",
    "explanation": "Grade 1 needs a valid supine view showing no fluid, and that absence was never established. Defaulting to grade 0 treats a missing view as a negative one. Inferring fluid in the supine view is an assumption the images cannot support, so grade 2 is also unsupported.",
    "id": 68
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "After gain is balanced so that aortic blood is dark and the liver is medium gray, a distended antrum is dark with a few small bright points drifting through it during a clip. What is the best description?",
    "options": {
      "A": "Solid food, because any bright echo within the lumen indicates particulate material present",
      "B": "Clear fluid with mobile bubbles, described by background and motion, not called solid",
      "C": "Indeterminate, because bright echoes in the lumen prevent any classification of content",
      "D": "Thick fluid, because bubbles raise the background echogenicity of the whole lumen"
    },
    "answer": "B",
    "explanation": "Mobile points against a homogeneous dark background do not make the lumen solid. Bright echoes alone do not block classification when the background and wall are clear. Bubbles do not raise the background echogenicity of the fluid around them, so the dominant pattern remains clear fluid.",
    "id": 69
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "The lumen looks clear at balanced settings. When overall gain is raised, fine echoes appear at the same time in the aortic blood, the liver and the lumen. What is the best next step?",
    "options": {
      "A": "Report particulate thick content because echoes appeared within the lumen at higher gain",
      "B": "Return to balanced gain and classify only the pattern that persists there",
      "C": "Report indeterminate and stop because the gain change altered the image",
      "D": "Lower the frequency and increase depth to see whether the echoes remain"
    },
    "answer": "B",
    "explanation": "Echoes that fill blood, liver and lumen together reflect display amplification, so reporting particulate content would label noise as solids. A quick gain correction resolves the question without abandoning the study. Changing frequency and depth adds new variables and does not address the actual source of the echoes.",
    "id": 70
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "The antrum is securely identified. The lumen is bright with a frosted-glass pattern and ring-down, and the posterior wall cannot be followed. Gain reduction and an angle change do not alter the pattern. What is the best report?",
    "options": {
      "A": "Grade 2 clear fluid, because a bright lumen is visible in both positions",
      "B": "Empty appearance, because the posterior wall cannot be followed through the content",
      "C": "Indeterminate, because ring-down artifact makes any classification of antral content unsupported in either position",
      "D": "Thick or solid-appearing content with limited posterior wall, described without a clear-fluid grade"
    },
    "answer": "D",
    "explanation": "A bright frosted lumen is not a clear-fluid pattern, so a clear-fluid grade does not apply. Loss of the posterior wall is a visibility limit and does not indicate an empty lumen. Because identity is secure and the pattern persists after optimization, a conservative content description is supported rather than a blanket indeterminate result.",
    "id": 71
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "A patient reports prolonged fasting. Repeated adequate views in two positions show a stable heterogeneous pattern within the identified antrum. What is the best approach?",
    "options": {
      "A": "Document the heterogeneous pattern and the discordant history, then plan for unresolved risk",
      "B": "Label the pattern artifact because the stated fasting interval makes solid content unlikely to be present",
      "C": "Repeat scanning until the image agrees with the reported fasting history",
      "D": "Record the antrum as empty because the history takes priority over the image"
    },
    "answer": "A",
    "explanation": "Relabeling a repeatable pattern as artifact to match the history erases a real finding. Scanning again in order to obtain agreement is confirmation seeking and not evidence gathering. Recording an empty antrum would contradict adequate images, since the image cannot be overruled by a reported interval.",
    "id": 72
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "On a long clip the identified antrum looks target-like in both positions. The walls briefly separate into a small dark lumen, then appose again. No repeatable fluid pocket or particulate content is seen. What is the best statement?",
    "options": {
      "A": "Clear fluid grade 1, because a dark lumen opened at some point during the whole clip",
      "B": "Indeterminate, because the lumen changed shape during a contraction",
      "C": "Empty appearance within study limits, documenting the contraction without claiming zero aspiration risk",
      "D": "Thick content, because the changing shape and wall motion imply organized solid material inside the antral lumen"
    },
    "answer": "C",
    "explanation": "A transient dark opening during peristalsis is not a repeatable fluid pocket, so no fluid grade follows. Contraction is expected in a dynamic stomach and does not by itself make the study unclassifiable. Shape change does not suggest organized material, and nothing particulate was seen.",
    "id": 73
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "In an urgent case, bright reverberation hides the posterior antral wall. Brief changes in position, angle and window do not clear it, and time is limited. What is the best action?",
    "options": {
      "A": "Infer an empty antrum from the clear anterior wall and proceed routinely",
      "B": "Keep repeating the same view until the posterior wall finally appears",
      "C": "Report a negative scan because no solid content was positively identified in the available views",
      "D": "Label the scan nondiagnostic and plan the airway for unresolved aspiration risk"
    },
    "answer": "D",
    "explanation": "The anterior wall alone says nothing about the lumen content. Repeating an obscured view without a new strategy adds no evidence and costs time. Failure to identify content is not a negative result, so reporting a negative scan would give false reassurance.",
    "id": 74
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "After vomiting and suction, a repeat scan shows a small, gas-filled antrum with a hard-to-see posterior wall. What does this finding support?",
    "options": {
      "A": "A new state with limited visibility, not proof that the stomach is empty",
      "B": "Complete gastric emptying, because suction removed the visible material",
      "C": "Grade 0, because the gas-limited antrum shows no clear fluid in either view",
      "D": "Cancellation, because vomiting proves that large solid residue must remain"
    },
    "answer": "A",
    "explanation": "Suction may reduce content but does not prove the whole stomach is empty. A grade needs adequate, comparable views, which a gas-limited antrum does not provide. Vomiting does not establish what remains, so assuming a large solid residue overreaches in the opposite direction.",
    "id": 75
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "A dark region is seen near the liver edge. Which feature best supports true intraluminal clear fluid?",
    "options": {
      "A": "A dark region seen anywhere in the right upper quadrant on a single optimized still image",
      "B": "Posterior enhancement alone, since cystic structures do not produce it",
      "C": "A dark space bounded by the antral wall that shifts with position or peristalsis",
      "D": "A dark region adjacent to the liver that does not change between views"
    },
    "answer": "C",
    "explanation": "A single still of a dark region cannot show that it lies inside the antrum. Posterior enhancement occurs behind many fluid-filled structures and does not identify the stomach. A fixed dark region unchanged between views is more consistent with a vessel or another structure than with gastric fluid.",
    "id": 76
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "A first scan showed heterogeneous content. After a delay, a second operator obtains a technically poorer image with a less visible lumen and calls the stomach improved. What is the best statement?",
    "options": {
      "A": "Improved, because the lumen appears darker and less echogenic than before",
      "B": "Serial comparison is limited, and reduced visibility is not physiologic improvement",
      "C": "Completely emptied, because the second operator used a more reassuring label",
      "D": "Unchanged, because two different operators cannot be compared and the first label simply stands"
    },
    "answer": "B",
    "explanation": "A darker or less visible lumen on a worse image may reflect technique, not content. A different label does not establish emptying, and complete emptying cannot be shown from a limited study. Operators can be compared when direct features and settings are matched, so the first label does not stand automatically.",
    "id": 77
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 6,
    "question": "Which documentation line best fits an adequate two-position study showing fluid only in right lateral decubitus?",
    "options": {
      "A": "Antrum identified in both views, adequate; clear fluid; grade 1; limitations stated; images archived",
      "B": "Normal stomach, safe for induction, no aspiration risk on ultrasound",
      "C": "Gastric ultrasound negative; antrum empty; grade 0 by default",
      "D": "Qualitative scan completed with a probable empty stomach, no risk grade assigned, and images saved for later review"
    },
    "answer": "A",
    "explanation": "Terms such as normal, safe and no aspiration risk claim more than morphology can prove. Calling an antrum empty with grade 0 contradicts the visible fluid in the lateral view. A probable empty stomach names no positions, no adequacy and no grade, so a reviewer cannot match it to the archive.",
    "id": 78
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "A 45-year-old nonpregnant adult is scanned supine. The antrum is clear and fluid-filled, and the operator plans to enter the area into the adult clear-fluid volume equation. What is the most appropriate next step?",
    "options": {
      "A": "Turn the patient to right lateral decubitus, reacquire the landmark plane, then measure",
      "B": "Enter the supine area and subtract a small correction factor for the position change and probe angle",
      "C": "Press harder with the probe to hold the antrum still, then measure",
      "D": "Use the supine frame because the antrum looks large and well defined"
    },
    "answer": "A",
    "explanation": "The equation was derived from right lateral decubitus area, so a supine area has no validated meaning in it. An improvised position correction has no basis in the model. Extra probe pressure deforms both diameters and the shape. A large, well-defined image does not change the position requirement.",
    "id": 79
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "An operator places one caliper on the inner mucosal edge of the anterior wall and the other on the outer serosal edge of the posterior wall. The numbers display with two decimals. What is the main problem?",
    "options": {
      "A": "The two decimal places are too few to reflect the true wall thickness",
      "B": "The boundaries are mixed, and extra precision cannot repair the inconsistent convention",
      "C": "The craniocaudal axis should always be measured before the anteroposterior axis to limit wall error",
      "D": "The diameters should be entered in millimeters to compensate for the wall"
    },
    "answer": "B",
    "explanation": "Showing more decimals does not change which edge was measured. The order of the two diameters does not matter as long as both are perpendicular and on the outer serosa. Switching to millimeters would break the centimeter-based equation without correcting the boundary mismatch.",
    "id": 80
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "Two valid, perpendicular outer-wall diameters are recorded in right lateral decubitus. The AP is 2.0 cm and the CC is 5.0 cm. The antrum shows only a thin rim of clear fluid. Using the ellipse method, what is the antral area, rounded sensibly?",
    "options": {
      "A": "About 10.0 cm², which is the simple product of the two diameters",
      "B": "About 15.7 cm², found by multiplying by pi and dividing by two",
      "C": "About 3.9 cm², found by adding the diameters and dividing by pi",
      "D": "About 7.9 cm², found by multiplying by pi and dividing by four"
    },
    "answer": "D",
    "explanation": "The plain product ignores the elliptical shape and overstates the area. Dividing by two instead of four doubles the result. Adding diameters does not produce an area at all. The ellipse area is pi times 2.0 times 5.0 divided by four, which is about 7.9 square centimeters.",
    "id": 81
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "In a clear-fluid scan, the measured area is entered into the prediction equation and returns a negative volume in a 78-year-old with a small, collapsed-appearing antrum. How should the result be handled?",
    "options": {
      "A": "Report zero milliliters because a negative volume means an empty stomach after fasting",
      "B": "Round the value up to the lowest number the model allows",
      "C": "Treat it as a signal to audit inputs and applicability first",
      "D": "Average it with the previous frame until the result becomes positive"
    },
    "answer": "C",
    "explanation": "A negative output is a mathematical artifact, not a physiologic finding. Clipping to the nearest allowed number presents an extrapolation as validated. Averaging until the sign changes hides a technique or model problem and selects frames to suit the result.",
    "id": 82
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "A patient is 8 months pregnant, and the antrum is clearly visible in right lateral decubitus with a complete serosal boundary. Measurements are technically excellent. What is the best way to report the study?",
    "options": {
      "A": "Calculate the adult model volume and add a note that pregnancy may affect it",
      "B": "Report the qualitative content and measured area, with no adult-model volume",
      "C": "Use the supine area instead, since pregnancy makes the lateral position unreliable",
      "D": "Reduce the predicted volume by a fixed fraction to account for the uterus"
    },
    "answer": "B",
    "explanation": "Adding a caveat still produces an unsupported number. The model was built for nonpregnant adults in right lateral decubitus, so a supine substitute is also invalid. An invented fractional adjustment has no validation behind it. A good image does not make an inapplicable model applicable.",
    "id": 83
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "A trained operator traces the antrum twice on the same frozen frame and gets nearly identical areas. A colleague says this proves the measurement is accurate. What is the best response?",
    "options": {
      "A": "Agree, since two matching traces confirm the plane and wall were identified correctly by the operator",
      "B": "Agree, but only if both traces were drawn by the same operator",
      "C": "Disagree, because matching traces show reproducibility on one image, not a correct plane",
      "D": "Disagree, because only an automated trace can establish repeatability"
    },
    "answer": "C",
    "explanation": "Redrawing one frozen frame tests only the operator's tracing consistency. It cannot reveal an oblique plane, a wrong wall, or a model mismatch. Who draws the trace does not establish accuracy. Automated tracing does not verify identity, frame, or boundary either, so it is not the standard for repeatability.",
    "id": 84
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "An antrum appears large because the probe was swept so that the long axis stretches across the image, and the landmarks no longer line up. The operator wants to use this frame because it gives the largest area. What should happen?",
    "options": {
      "A": "Keep the frame, since the largest ellipse is the most conservative estimate",
      "B": "Measure only the craniocaudal axis and estimate the other from the image",
      "C": "Reduce both diameters by a fixed percentage to correct for the sweep",
      "D": "Reacquire a true cross-section with coherent landmarks before measuring"
    },
    "answer": "D",
    "explanation": "A larger ellipse from an oblique plane is a distortion, not a safe overestimate. Guessing one axis breaks the two-diameter method. A fixed percentage reduction is an improvised correction with no validation. The plane must be rebuilt first.",
    "id": 85
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "A scan shows heterogeneous, particulate material in an irregular antrum. Calipers can be placed, and the resulting area is small. What is the best approach?",
    "options": {
      "A": "Measure a small clear pocket in the lumen and use the adult equation",
      "B": "Report the small area as reassuring and omit the content description",
      "C": "Trace the irregular boundary freehand and enter the traced area into the adult equation anyway",
      "D": "Stop quantification and report the mixed or solid-appearing pattern as a concern"
    },
    "answer": "D",
    "explanation": "A single clear pocket is not representative of the whole antrum. A small area does not erase concerning content or make a clear-fluid model valid. A freehand trace does not cure a model assumption that fails. Content classification comes before any quantification.",
    "id": 86
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "A machine displays an automatic area for the antrum with a smooth outline. What must the operator still do before accepting the number?",
    "options": {
      "A": "Review the boundary segments, the units, the patient position, and model eligibility",
      "B": "Nothing further, because automatic tools verify the serosal boundary, units, and position on every frame",
      "C": "Multiply the area by the patient's weight in kilograms first",
      "D": "Convert the area to square millimeters so it matches most displays"
    },
    "answer": "A",
    "explanation": "Automation does not confirm gastric identity, boundary choice, frame selection, or whether the patient fits the model. Multiplying by weight is unrelated to this equation. The volume equation expects centimeter units, so converting to millimeters would introduce an error.",
    "id": 87
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "On serial scanning, the second estimate is smaller than the first. The second scan was done with the patient in a different position and the operator used free tracing instead of the ellipse. What is the most defensible conclusion?",
    "options": {
      "A": "The stomach has emptied, because the estimate decreased",
      "B": "The stomach has emptied, but only by the same percentage as the change in the numbers",
      "C": "The patient needs repeat fasting counseling based on the lower value",
      "D": "The estimates are not comparable, so no confident change should be reported"
    },
    "answer": "D",
    "explanation": "A smaller number after changing position and method may reflect technique alone. Computing a percentage from noncomparable values repeats the same mistake. Counseling based on an uncertain trend adds a clinical action to an unsupported inference. Matched conditions are needed first.",
    "id": 88
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "A patient has a calculated predicted volume that sits just on either side of a locally used threshold depending on which valid frame is used. What is the best next step?",
    "options": {
      "A": "Pick the frame that supports the planned anesthetic and document that one",
      "B": "Round the result toward the safer-looking side and record only that number",
      "C": "Report it as near the boundary and combine it with the clinical picture",
      "D": "Discard the study and assume the stomach is full without any further assessment"
    },
    "answer": "C",
    "explanation": "Selecting the preferred frame hides uncertainty and biases the record. Rounding toward a desired plan does the same. Discarding a technically valid study and assuming the worst ignores the useful qualitative and quantitative information. The honest report states the range and integrates it with symptoms, history, urgency, and consequences.",
    "id": 89
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "A calculated volume of 430 mL appears in a patient with a collapsed-looking antrum and no symptoms. The operator suspects the area was entered in the wrong unit. What does this reasoning reflect?",
    "options": {
      "A": "A reasonable audit, since a linear unit error is squared in the area",
      "B": "An overreaction, because model outputs below 500 mL are always valid",
      "C": "A reason to average the value with the lowest possible volume",
      "D": "A reason to replace the area with the AP diameter alone"
    },
    "answer": "A",
    "explanation": "Millimeters entered where centimeters are expected inflate the area by a large factor, so an implausible output should trigger a unit and transcription check. Falling inside the model range does not prove the inputs were right. Averaging or swapping in a single diameter has no validity.",
    "id": 90
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 7,
    "question": "A hospital builds a spreadsheet for the adult gastric volume model. Which design feature best protects against clinical misuse?",
    "options": {
      "A": "A single output field showing many decimal places to impress reviewers and imply precision",
      "B": "Automatic acceptance of any patient age, body size, or content type",
      "C": "Hidden equation constants so that staff cannot alter them locally",
      "D": "Visible units, valid ranges, version, and flags for out-of-range inputs"
    },
    "answer": "D",
    "explanation": "Extra decimals imply precision the method lacks. Accepting any patient defeats the population limits. Hidden constants stop review and version tracking. A governed tool shows units, ranges, and version and makes impossible inputs visible.",
    "id": 91
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "A patient scheduled for elective surgery cannot recall when he last ate. He has no symptoms. The antrum is seen in both standard positions with apposed walls. What is the best interpretation?",
    "options": {
      "A": "An adequate empty appearance that reduces one uncertainty without removing aspiration risk",
      "B": "Proof that the stomach is empty, so other aspiration risk factors can be set aside at induction",
      "C": "A nondiagnostic study, because the history was unreliable before the scan was started",
      "D": "A finding that is valid only if the patient repeats his fasting history reliably"
    },
    "answer": "A",
    "explanation": "Calling the stomach proven empty overstates what one focused view of the antrum can show, and other risk factors remain. An unreliable history is the reason to scan; it does not make adequate images nondiagnostic. The validity of an adequate image does not depend on the patient later repeating a reliable history.",
    "id": 92
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "In a time-critical emergency, the antrum cannot be identified after reasonable optimization, and the team stops scanning. How should the result be reported?",
    "options": {
      "A": "Negative, because no solid or thick content could be seen in the stomach",
      "B": "Low risk, since an attempted scan carries the same weight as an empty stomach",
      "C": "Nondiagnostic, with pretest aspiration concern unchanged and a plan that accounts for it",
      "D": "Pending, to be reclassified once the procedure ends and the patient has fully recovered from anesthesia"
    },
    "answer": "C",
    "explanation": "Failing to see content is not the same as seeing none, so negative is a false reassurance. An attempt is not a result and does not lower risk. The state should be named at the bedside, not deferred until after the procedure.",
    "id": 93
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "A patient reports a long fast but remains nauseated and distended. The antrum looks empty in adequate views. What is the best next step?",
    "options": {
      "A": "Rescan until an image shows content that explains the symptoms",
      "B": "Disregard the symptoms because the examined antrum looks empty on the standard views obtained",
      "C": "Report the study as indeterminate because the symptoms contradict the image obtained",
      "D": "Keep both findings, recheck adequacy, and plan cautiously around the unresolved symptoms"
    },
    "answer": "D",
    "explanation": "Rescanning to force a different appearance is selective scanning. Dismissing the symptoms treats a focused sample at one moment as if it excluded all gastric or obstructive pathology. A technically adequate, interpretable study is not indeterminate merely because it conflicts with the clinical story.",
    "id": 94
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "A bright, echogenic pattern fills an antrum that was otherwise visualized clearly, and gain was set high. What should be done before calling it solid content?",
    "options": {
      "A": "Lower the gain and watch motion and wall visibility to exclude air artifact",
      "B": "Classify it as solid content, since bright echoes are the defining feature of food in the stomach",
      "C": "Apply the clear-fluid volume equation to the area that appears bright",
      "D": "Record the examination as not attempted because the image looks unusual"
    },
    "answer": "A",
    "explanation": "Brightness alone does not define solid content, because air and excessive gain can both create echoes. A volume equation for clear fluid does not apply to uncertain content. The examination was attempted, so labeling it not attempted would misreport what was done.",
    "id": 95
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "A reliable patient reports appropriate fasting, yet adequate views show a repeatable heterogeneous, solid-appearing pattern. Which statement is best?",
    "options": {
      "A": "The history must be false, so the patient should be told he ate recently",
      "B": "Report the morphology and the discordant history, then weigh urgency, alternatives, and expertise",
      "C": "The finding indicates a motility disorder, which should be recorded as the diagnosis",
      "D": "The scan should be ignored, because elapsed fasting time reflects true gastric contents in every patient"
    },
    "answer": "B",
    "explanation": "Assuming the history is false is not supported by the image alone. Ultrasound identifies a pattern, not its cause, so naming a motility disorder overreaches. Fasting duration describes time, not current contents, so it cannot overrule a convincing finding.",
    "id": 96
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "Which situation is the best example of a gastric scan adding little decision value?",
    "options": {
      "A": "An elective patient with a fasting history that conflicts between two different sources today",
      "B": "A patient with documented recent solid intake whose plan would not change",
      "C": "A patient with new vomiting after an earlier adequate scan was obtained",
      "D": "A patient on a medication that may slow emptying and has uncertain intake"
    },
    "answer": "B",
    "explanation": "Conflicting history is a classic reason to scan, since the result could move the plan. New vomiting makes the earlier study obsolete and justifies reassessment. A drug that may slow emptying together with uncertain intake leaves real uncertainty that a result could resolve.",
    "id": 97
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "A team wants to repeat a gastric scan an hour after the first. Which reason best justifies repeating it?",
    "options": {
      "A": "A defined interval after intake or new vomiting could change the plan",
      "B": "The first image was acceptable but the operator wants to see a more reassuring result",
      "C": "The patient is anxious and would like another look at the screen",
      "D": "A different volume number might finally fit within a fasting-population range"
    },
    "answer": "A",
    "explanation": "Repeating to obtain a preferred result is selective scanning. Patient anxiety alone does not create a new clinical question. A population range is not a safety threshold, so chasing a number does not improve the decision.",
    "id": 98
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "The antrum is adequately seen and shows clear fluid, but the patient lies outside the validated population for the volume equation. How should the result be reported?",
    "options": {
      "A": "As an exact volume in milliliters, since the equation is easy to apply and widely used at bedside",
      "B": "As nondiagnostic, since no number can be produced from a single image",
      "C": "The qualitative clear-fluid grade, noting that quantitative modeling was not applicable",
      "D": "As negative, because clear fluid is generally lower risk than solid content"
    },
    "answer": "C",
    "explanation": "An out-of-model estimate would be a false precision. The qualitative appearance is still interpretable, so the study is not nondiagnostic. Clear fluid is a positive finding with a content grade; labeling it negative misstates what was seen.",
    "id": 99
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "After an uneventful anesthetic, a colleague says the preoperative scan was clearly correct because no aspiration occurred. What is the best response?",
    "options": {
      "A": "Agree, because the outcome shows the classification was accurate",
      "B": "Say that the plan changed, which proves the scan improved the outcome",
      "C": "Judge only the final outcome, because the decision made at the time cannot be reviewed fairly",
      "D": "Judge the decision by what was known then, since a good outcome proves little"
    },
    "answer": "D",
    "explanation": "An uncomplicated course does not prove the image was classified correctly. A change in plan shows the scan affected a decision but not that outcome improved. Decisions can be reviewed using the pretest assessment, adequacy, and alternatives available at the time.",
    "id": 100
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "An antrum scan shows an empty stomach in adequate views, but airway examination predicts difficult ventilation. What does the gastric finding contribute?",
    "options": {
      "A": "A reduction in aspiration concern only, with airway rescue preparation maintained",
      "B": "Permission to skip rescue equipment because the stomach is empty",
      "C": "Evidence that the airway is no longer difficult after the gastric scan was completed",
      "D": "A reason to postpone the case until the airway improves"
    },
    "answer": "A",
    "explanation": "An empty stomach does not make the airway easy or remove the need for rescue preparation. The scan says nothing about airway anatomy. Postponement is not required by a reassuring gastric finding and is unrelated to it.",
    "id": 101
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "Which documentation statement is best for a nondiagnostic gastric examination?",
    "options": {
      "A": "Gastric ultrasound was done and the stomach is cleared for anesthesia without further risk or review",
      "B": "Inadequate because of gas, pretest uncertainty remains, plan reflects unresolved aspiration risk",
      "C": "Safe stomach, no aspiration risk, and no further precautions are needed at induction",
      "D": "Examination not recorded because no useful image was obtained during the attempt"
    },
    "answer": "B",
    "explanation": "\"Cleared\" and \"safe stomach\" are overbroad shorthand that no image can support. Omitting the record loses the nondiagnostic state, which is the most important message for the next clinician.",
    "id": 102
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "In which scenario is it most reasonable to proceed with surgery despite a concerning solid-appearing gastric finding?",
    "options": {
      "A": "A routine elective case that could easily be postponed by a few days",
      "B": "A case in which the patient strongly prefers the earlier surgery date even though clinical urgency is low",
      "C": "A time-critical procedure where delay causes substantial harm and the plan accounts for aspiration",
      "D": "Any case where the airway looks easy and the antrum is clearly visible"
    },
    "answer": "C",
    "explanation": "In low-urgency cases postponement is the more reasonable response to a concerning finding. Patient preference does not remove the hazard. An easy airway does not decide whether urgency outweighs aspiration risk.",
    "id": 103
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 8,
    "question": "A team writes, before scanning, what they will do if the scan is adequate and empty, shows clear fluid, shows thick content, or is nondiagnostic. What is the main benefit?",
    "options": {
      "A": "It guarantees that the scan will be diagnostic",
      "B": "It lets the team shorten the time spent examining each patient",
      "C": "It removes the need to consider symptoms or urgency once the result is known",
      "D": "It prevents a search for permission and gives every result a pathway"
    },
    "answer": "D",
    "explanation": "Planning cannot make an examination diagnostic. Time saved is incidental, not the aim. Symptoms and urgency still must be integrated after the result is known.",
    "id": 104
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A 34-year-old patient at 36 weeks of gestation is scanned in a supported left tilt because she becomes symptomatic when flat. The antrum is identified and shows clear fluid. What is the appropriate report?",
    "options": {
      "A": "Describe the clear fluid and the tilt used, and state the adult volume equation was not applied",
      "B": "Enter the antral area into the standard adult equation and report the estimated volume in milliliters",
      "C": "Relabel the left tilt as right lateral decubitus so that a two-position grade can be assigned",
      "D": "Report the study as nondiagnostic because any modified position makes qualitative interpretation unreliable"
    },
    "answer": "A",
    "explanation": "The adult equation was built in nonpregnant adults, so entering a pregnancy measurement into it applies the model outside its validation. Relabeling a tilt as right lateral decubitus misstates the acquisition and breaks comparability with any validated grade. Calling the study nondiagnostic ignores that qualitative morphology can remain interpretable when identity and adequacy are secure. The supported report is the qualitative finding with the actual position and the withheld model.",
    "id": 105
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A patient with a body mass index of 44 kg/m² has a clear antrum with a complete wall traced in right lateral decubitus. The calculator returns a number. How should this be handled?",
    "options": {
      "A": "Accept the number because the image quality was excellent and the wall outline was complete on both axes",
      "B": "Report the qualitative category and state that the adult model's body-size boundary was exceeded",
      "C": "Divide the calculated volume by the body weight to correct for the larger body size",
      "D": "Repeat the scan with higher gain until the antrum looks smaller and the number falls"
    },
    "answer": "B",
    "explanation": "Image quality establishes visibility, not model validity, and the adult model is stated for a body mass index below 40 kg/m². Dividing by weight is an invented correction that does not create validation. Raising gain to alter the apparent size manipulates the measurement instead of respecting the boundary. The qualitative category stays useful, and the refusal of quantification should be stated.",
    "id": 106
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "An anesthesiologist scans a patient with obesity and sees only the anterior wall of a fluid-filled structure. The posterior wall is lost in attenuation. What is the best next step?",
    "options": {
      "A": "Classify the content as clear fluid from the visible anterior wall and proceed with the plan",
      "B": "Apply firm sustained probe pressure to bring the posterior wall into view and then measure the whole antral area",
      "C": "Record the target as partially visualized, avoid classifying or measuring, and choose another risk strategy",
      "D": "Count the lumen as empty because no posterior echoes returned from the deeper tissue"
    },
    "answer": "C",
    "explanation": "A partial wall cannot support a content classification, so classifying from the anterior wall alone is premature. Heavy pressure compresses the antrum and can create an apparently empty structure. Missing posterior echoes reflect attenuation, so reading them as an empty lumen mistakes poor penetration for absence of content. Stating the limitation and using another strategy is the defensible choice.",
    "id": 107
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A 6-year-old child shows a predominantly clear-fluid antrum with the landmarks identified. No pediatric volume method has been validated for this child's age and size. What should be documented?",
    "options": {
      "A": "A volume estimate from the adult equation, adjusted by dividing the result by the child's weight",
      "B": "The clear-fluid pattern and positions examined, with a note that no volume model was applied",
      "C": "A statement that the stomach is empty because the child tolerated only a supine contextual view",
      "D": "The adult threshold for a high-volume stomach, applied after scaling the measurement to body surface"
    },
    "answer": "B",
    "explanation": "Weight-normalizing an adult estimate does not create pediatric validation, so the adjusted adult number is unsupported. A clear-fluid pattern contradicts a claim of an empty stomach, and tolerance of a supine view is not a content finding. Importing an adult threshold through scaling repeats the same error in a different form. A qualitative description with the model decision stated is supported.",
    "id": 108
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A patient reports a previous gastric operation with unclear details. A fluid-filled structure lies beneath the liver, but its continuity and wall relationships do not match the expected antrum. Additional sweeps produce more shapes. What is the correct outcome?",
    "options": {
      "A": "Trace the largest fluid-filled structure and apply the standard adult equation to it",
      "B": "Grade the content using the standard qualitative scale because a fluid space is clearly present on the image obtained",
      "C": "Describe the finding as an empty stomach because no recognizable antrum can be located",
      "D": "Classify the study as nondiagnostic for standard gastric assessment and seek operative information or review"
    },
    "answer": "D",
    "explanation": "Measuring a convenient structure whose identity is unconfirmed gives the equation no defensible input. A standard grade also assumes the structure is the native antrum, which has not been shown. Failing to find an antrum is not evidence of an empty stomach, because the anatomy may simply be rearranged. An explicit nondiagnostic result with a request for more information is safer.",
    "id": 109
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A patient with type 2 diabetes has no gastrointestinal symptoms and a technically adequate scan showing an empty antrum. Which statement reflects sound interpretation?",
    "options": {
      "A": "The empty antrum removes aspiration concern, so other mechanisms no longer need to be considered",
      "B": "Diabetes alone proves retained gastric content, so the scan result should be disregarded",
      "C": "The group association with delayed emptying should be converted into a personal aspiration probability for this patient",
      "D": "The finding is a time-stamped observation that refines uncertainty without excluding other aspiration mechanisms"
    },
    "answer": "D",
    "explanation": "An empty appearance does not erase other aspiration mechanisms, so treating it as full clearance overreaches. A diabetes label does not prove retained content, and discarding an adequate scan wastes useful information. Group associations describe populations and do not assign a probability to one patient. The balanced reading keeps the image and the clinical context together.",
    "id": 110
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A patient receiving a GLP-1 receptor agonist presents for an urgent procedure. What is the best use of gastric ultrasound in this setting?",
    "options": {
      "A": "Replace the medication history, since the scan can prove that the drug caused delayed emptying",
      "B": "Describe current antral content as one input alongside the drug details, symptoms, urgency, and local guidance",
      "C": "Apply a single universal hold interval to the scan result and cancel the case if it is exceeded by even a small margin",
      "D": "Declare the patient cleared for airway management whenever the antrum looks empty on one view"
    },
    "answer": "B",
    "explanation": "Ultrasound shows content at the time of the scan and cannot prove a drug caused the finding. No universal hold interval exists, and local policy must be verified for date and scope. Calling the patient cleared from one empty view converts a time-stamped observation into a permanent guarantee. Current content information is useful when added to the full assessment.",
    "id": 111
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A critically ill patient receiving enteral feeds has a tube in place. The antral lumen shows mixed echogenic content. Which approach is most defensible?",
    "options": {
      "A": "Confirm echoes lie within the lumen, then describe the pattern and apply a clear-fluid volume model to the content",
      "B": "Assume the stomach is empty because aspirated tube output was clear and small in volume",
      "C": "Confirm the native antrum and intraluminal echoes, then describe the pattern without a clear-fluid model",
      "D": "Identify the formula type and the exact time of administration from the brightness of the echoes"
    },
    "answer": "C",
    "explanation": "A clear-fluid model does not apply to enteral content, so using it after confirming the lumen still misuses the equation. Aspirated output does not prove that gastric content has been removed. Echo appearance cannot reliably identify the formula or the timing of a feed. Confirming identity and describing the pattern stays within what the image supports.",
    "id": 112
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A trainee obtains a clear antral image in a patient scanned semirecumbent because of severe pain, and records the study as a standard right lateral decubitus examination. What is the main problem?",
    "options": {
      "A": "The probe frequency should have been raised, which would have made the position irrelevant",
      "B": "The modified position is unsafe in all patients with pain and should never be used",
      "C": "The study should be repeated three times in the same position to confirm the grade",
      "D": "The label misstates the acquisition, so a position-dependent grade may be wrongly applied"
    },
    "answer": "D",
    "explanation": "Frequency settings change image quality but do not alter which position evidence applies. A modified position may be the safest option and can still support qualitative observations when documented accurately. Repeating the scan in the same position does not make it the validated position. Misnaming the position is the error, because downstream readers will assume conditions that were not met.",
    "id": 113
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "In a 29-year-old woman 12 hours after urgent cesarean delivery with nausea and recent opioids, the antrum looks empty on an adequate scan. Which interpretation is appropriate?",
    "options": {
      "A": "Delivery restored normal motility, so the earlier pregnancy interpretation can be copied forward",
      "B": "An empty adequate view excludes every cause of nausea and aspiration concern in this patient",
      "C": "The scan is a new time-stamped observation to be weighed with symptoms, medications, and urgency",
      "D": "The postpartum label shows retained content, so the scan should be repeated until content appears"
    },
    "answer": "C",
    "explanation": "Delivery does not instantly restore prepregnancy physiology, and a prior interpretation should not be carried forward. An empty antrum does not exclude other causes of nausea or aspiration risk. A postpartum label is not a content diagnosis, and repeating scans to find content biases the result. The scan joins the clinical picture as a current observation.",
    "id": 114
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A quality review of a hospital's gastric ultrasound service finds that no study has ever been recorded as quantification declined. What is the most reasonable conclusion?",
    "options": {
      "A": "Model limits may be ignored, so calculator safeguards and population checks should be reviewed",
      "B": "The service has perfect operators who never encounter patients outside the model's range of validity",
      "C": "The result shows the calculator works well for children, so pediatric use can expand",
      "D": "Refusals should be removed from the audit because they suggest poor training in the unit"
    },
    "answer": "A",
    "explanation": "Across a mixed population some patients fall outside the model, so zero refusals suggests limits are not being applied. Assuming flawless operators ignores that pregnancy, obesity, and altered anatomy occur routinely. The adult equation is not validated for children, so the finding does not support pediatric use. Appropriate refusals are a sign of safe practice, and a very high rate may instead point to poor access or training.",
    "id": 115
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A clinician plans to scan a patient before using the volume equation. Which sequence best reflects the population-boundary time-out?",
    "options": {
      "A": "Perform the calculation first, then check age, body size, and position only if the number looks surprising to staff",
      "B": "Check age group, pregnancy status, body size, prior surgery, position, and model exclusions before arithmetic",
      "C": "Rely on the calculator to warn about exclusions, since software always enforces population limits",
      "D": "Check only the patient's diagnosis, since diagnosis alone defines whether the model applies"
    },
    "answer": "B",
    "explanation": "Checking after the calculation lets an invalid number influence thinking before the mismatch is found. Calculators often accept any entered value, so assuming they enforce limits hides a population mismatch. A diagnosis does not define the model's domain, which depends on age, size, position, anatomy, and content. Verifying conditions first lets the operator stop before arithmetic.",
    "id": 116
  },
  {
    "domain": "gastric_ultrasound",
    "chapter": 9,
    "question": "A patient in the intensive care unit has a feeding tube, a spinal precaution, and cannot be turned. The antrum is seen in a supine view, and the team asks for a standard two-position clear-fluid grade. What is the best response?",
    "options": {
      "A": "Provide the grade, since a technically excellent supine view can substitute for the missing second research position",
      "B": "Turn the patient despite the precaution so that the research position is completed",
      "C": "Describe the supine finding, record the limitation, and state that the two-position grade is unavailable",
      "D": "Report low risk because the tube is in place and the supine view looks reasonably clear"
    },
    "answer": "C",
    "explanation": "Image quality does not stand in for a position the grade requires, so substituting the supine view overstates the evidence. Patient safety outranks completing a research-derived position, and turning against a spinal precaution risks harm. A feeding tube does not guarantee an empty stomach, so reporting low risk from it is unsupported. A qualitative description with the missing position named is honest and still useful.",
    "id": 117
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "An anesthesiologist places a linear probe longitudinally across an intercostal space and sees two bright curved ribs with shadows and a line between them. What does this confirm?",
    "options": {
      "A": "The lung beneath is normally aerated and free of any pleural disease.",
      "B": "Sliding is present at that point and pneumothorax is excluded.",
      "C": "The probe is positioned over an intercostal pleural window, so pleural assessment can begin.",
      "D": "The pleural line is thickened and the beam is already perpendicular to it, so sliding can be judged."
    },
    "answer": "C",
    "explanation": "The bat sign confirms the intercostal window and landmarks only. It does not establish normal aerated lung, it says nothing about motion until sliding is actually assessed, and it does not show that the pleural line is thickened or the beam perpendicular.",
    "id": 118
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "After induction, a patient shows a clear pleural line and A-lines on the right, but no obvious sliding. Tidal volume is very small. What is the best next step?",
    "options": {
      "A": "Extend the clip, check for lung pulse, compare sides, and review ventilator settings.",
      "B": "Report right pneumothorax from the absent sliding and request immediate chest decompression at once now.",
      "C": "Report normal lung because A-lines are present and the pleural line is clear.",
      "D": "Switch to M-mode and treat the barcode pattern as definitive."
    },
    "answer": "A",
    "explanation": "Very low tidal ventilation is a technical and physiologic confounder, so longer observation, lung pulse, and comparison are appropriate. Absent sliding alone is not a pneumothorax diagnosis, A-lines are not proof of normality, and M-mode does not rescue an uncertain B-mode finding.",
    "id": 119
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "A zone shows bright irregular interfaces and dirty shadowing in the chest wall, and the rib and pleura relationship cannot be seen. How should the zone be recorded?",
    "options": {
      "A": "Sliding absent, with A-lines presumed behind the shadowing.",
      "B": "Normal, because no pneumothorax pattern could be identified in the sampled chest wall.",
      "C": "Limited, with vertical artifacts counted as B-lines for the report.",
      "D": "Nondiagnostic, naming the hemithorax and zones left unassessed in the handoff."
    },
    "answer": "D",
    "explanation": "When the pleural line cannot be shown, no sliding, A-line, or pneumothorax conclusion is valid. Presuming A-lines or calling the zone normal invents findings, and superficial vertical artifacts from chest-wall air must not be counted as B-lines.",
    "id": 120
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "In a supine patient, the clinician finds liver-like echoes above a bright diaphragmatic line at the right base. Which action best resolves the finding?",
    "options": {
      "A": "Diagnose basal consolidation and measure the area of tissue.",
      "B": "Sweep through respiration and adjacent planes to separate mirror artifact from true tissue.",
      "C": "Label the finding pleural fluid because a dark boundary is visible below the line and above the diaphragm.",
      "D": "Accept the image as normal lung because the liver is seen."
    },
    "answer": "B",
    "explanation": "Mirror artifact is tied to a strong reflector and changes with geometry, so sweeping and confirming the liver below the diaphragm is the correct approach. A single duplicated pattern should not be called consolidation, a dark space below the diaphragm is not pleural fluid, and seeing liver alone does not make the lung normal.",
    "id": 121
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "A reviewer reads a note stating only that lungs are clear after two anterior sites were scanned. What is the main problem with this wording?",
    "options": {
      "A": "It uses too little detail about the probe's frequency, depth, gain, and cable path.",
      "B": "It implies complete assessment and disease exclusion beyond the pleural surfaces that were sampled.",
      "C": "It fails to describe respiratory sliding in the apical zones or the accompanying lung pulse and Doppler findings.",
      "D": "It relies on A-lines when B-lines are the standard normal finding."
    },
    "answer": "B",
    "explanation": "A narrow sample cannot support a statement about the whole lung. The defect is overstated scope, not missing probe detail, and B-lines are not the standard normal pattern.",
    "id": 122
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "Which finding best supports respiratory lung sliding at a sampled point?",
    "options": {
      "A": "Large whole-image translation that crosses the pleural level with every heartbeat and cough.",
      "B": "Bright parallel horizontal lines at regular intervals deep to the pleura.",
      "C": "A barcode appearance on M-mode through a confidently identified pleural line.",
      "D": "A fine shimmer at the pleural line between rib shadows synchronous with respiration."
    },
    "answer": "D",
    "explanation": "Sliding is a fine respiratory movement at the pleural interface between rib shadows. Whole-image motion with the heartbeat is cardiac transmission, horizontal lines are A-lines, and a barcode pattern records absent detectable motion.",
    "id": 123
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "A supine trauma patient cannot be turned because of spinal precautions. Anterior and lateral zones show sliding with A-line predominance. How should this be reported?",
    "options": {
      "A": "Anterior and lateral pattern is normal; posterior and dependent zones were not examined.",
      "B": "Lungs are normal overall because the accessible zones showed sliding and A-line predominance.",
      "C": "Consolidation and effusion are excluded in all dependent regions.",
      "D": "The examination is nondiagnostic and should not be documented."
    },
    "answer": "A",
    "explanation": "The report should separate the sampled normal pattern from the inaccessible dependent regions. Generalizing to the whole lung or excluding dependent disease is unsupported, and the accessible findings still deserve documentation.",
    "id": 124
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "Motion that is synchronous with the cardiac cycle is seen at the pleural line while the ventilator delivers almost no tidal volume. What is the best description?",
    "options": {
      "A": "Normal respiratory sliding, which confirms good bilateral inflation.",
      "B": "A barcode sign, which establishes a pneumothorax on that side and confirms complete lung collapse.",
      "C": "Subcutaneous emphysema, which should be counted as B-lines.",
      "D": "Lung pulse, which may support pleural apposition but does not explain reduced ventilation."
    },
    "answer": "D",
    "explanation": "Cardiac-synchronous pleural movement is lung pulse, and it should not be reported as respiratory sliding. It suggests apposition but not the cause of reduced ventilation. It is not a barcode pneumothorax sign and not chest-wall emphysema.",
    "id": 125
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "After the endotracheal tube is withdrawn slightly, bilateral sliding returns at the same anterior sites. What can reasonably be concluded?",
    "options": {
      "A": "Tube depth is now ideal, no other pulmonary abnormality remains, and further confirmation is unnecessary at this point.",
      "B": "The airway reassessment can stop because ultrasound has replaced capnography.",
      "C": "Regional inflation has probably improved, but depth and other pathology still need standard confirmation.",
      "D": "The earlier absent sliding was caused by pleurodesis."
    },
    "answer": "C",
    "explanation": "Restored sliding supports improved regional inflation but does not prove ideal depth or exclude other causes. Ultrasound complements, rather than replaces, capnography and pressure data, and nothing here points to pleurodesis.",
    "id": 126
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "A clinician plans a bilateral eight-zone survey of a supine patient. Which approach is most reproducible?",
    "options": {
      "A": "Sample one interspace per side and extend the finding to the whole hemithorax afterward.",
      "B": "Name the protocol, position, and zones first, then sweep each zone and grade confidence.",
      "C": "Scan only where the patient reports pain, then label the zones afterward from memory alone.",
      "D": "Use different probes and presets for each side to optimize every single clip."
    },
    "answer": "B",
    "explanation": "A named protocol, stated position, consistent sweeps, and a confidence grade make the survey repeatable. Single-point sampling, symptom-guided scanning, and changing probes between sides each undermine comparison.",
    "id": 127
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "On a zone map, a zone is graded 1 for technical confidence. What does this grade communicate?",
    "options": {
      "A": "Image quality was limited, and the grade says nothing about disease severity.",
      "B": "Disease in that zone is mild and needs no follow-up.",
      "C": "The zone was adequate and can be confidently called normal for that region without a repeat sweep.",
      "D": "The zone was not obtained and should be left blank on the map."
    },
    "answer": "A",
    "explanation": "Grade 1 means limited technical quality, while 2 is adequate and 0 is not obtained. Technical confidence is separate from disease severity.",
    "id": 128
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "The pleural line cannot be separated from fascia, and an M-mode cursor was placed through subcutaneous tissue. Which statement is correct?",
    "options": {
      "A": "The resulting trace is reliable because M-mode independently confirms the pleura.",
      "B": "A seashore appearance can be accepted without any B-mode landmarks being identified first, because M-mode alone is sufficient.",
      "C": "The trace is invalid until the pleural line is identified between two rib shadows in B-mode.",
      "D": "M-mode should replace B-mode because it is less operator dependent."
    },
    "answer": "C",
    "explanation": "M-mode does not repair a misplaced target. A cursor through subcutaneous tissue can create a convincing but invalid pattern, so identity must be secured in B-mode first.",
    "id": 129
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 10,
    "question": "Before declaring a zone normal, which finding on the time-out should lead to a report of limited or nondiagnostic?",
    "options": {
      "A": "The sampled zone shows an A-line pattern with a smooth pleural line throughout.",
      "B": "The clip includes one respiratory cycle with the rib shadows visible.",
      "C": "Rock and fan adjustments were used to sharpen the horizontal artifacts.",
      "D": "The diaphragm could not be identified for a basal zone that was examined."
    },
    "answer": "D",
    "explanation": "If an essential item such as basal diaphragm identification fails, the site must be reported as limited or nondiagnostic. A smooth pleural line with A-lines, visible ribs, and angle adjustments are expected components of an adequate normal zone.",
    "id": 130
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "During a lung survey, a vertical bright streak is seen in the near field. It fades by mid-screen and does not erase the A-lines it crosses. What is the best description?",
    "options": {
      "A": "A true B-line that should be counted because it is bright and vertical",
      "B": "A vertical artifact not meeting full B-line criteria, so it is not counted",
      "C": "Evidence of interstitial fluid that should prompt immediate diuretic therapy",
      "D": "A sign of pleural effusion that requires a repeat scan with a linear probe"
    },
    "answer": "B",
    "explanation": "Brightness and verticality alone do not define a B-line, because the artifact must also reach the bottom of the image and erase A-lines. Treating a fading streak as interstitial fluid would jump from an incomplete artifact straight to therapy. Pleural effusion is recognized by fluid between the pleural layers and a spine sign, not by a short near-field streak.",
    "id": 131
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "A transducer is angled obliquely and the pleural line is faint between the ribs. Several bright streaks start below the faint line. What should the operator do first?",
    "options": {
      "A": "Count the streaks anyway, since a faint pleural line still defines the upper boundary",
      "B": "Reduce depth until the streaks appear to reach the bottom of the image",
      "C": "Reposition for a clear pleural line between two ribs before judging any artifact",
      "D": "Increase gain until the pleural line and all streaks become clearly visible"
    },
    "answer": "C",
    "explanation": "Counting streaks that begin below the pleura applies the label before pleural origin is proven. Shortening the depth can make a short artifact look complete and so manufactures false evidence. Raising gain adds bright clutter and can create extra streaks from one interface, which makes the pleural question harder, not easier.",
    "id": 132
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "In a patient with bilateral anterior and lateral B-lines, a smooth pleural line, and preserved sliding, which statement is best supported by the scan alone?",
    "options": {
      "A": "The patient has cardiogenic pulmonary edema and needs diuresis",
      "B": "The patient has an inflammatory lung process because lines are bilateral and extend to the far field",
      "C": "Pulmonary fibrosis is present because the lines extend to the far field",
      "D": "A diffuse interstitial pattern is present, and its cause needs clinical integration"
    },
    "answer": "D",
    "explanation": "Naming cardiogenic edema from the pattern alone ignores that noncardiogenic and mixed causes overlap. Bilateral distribution does not point to an inflammatory process, since patchy spared areas and irregular pleura are the features that shift that way. Reaching the far field is part of the B-line definition and says nothing specific about fibrosis.",
    "id": 133
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "Six lines are visible in one interspace and then merge into a bright field as the probe is rocked slightly. How should this zone be recorded?",
    "options": {
      "A": "Six B-lines, because the first clear view gives the most reliable count",
      "B": "Confluent, with the count withheld and the angle dependence noted",
      "C": "Ten B-lines, estimated from the likely number hidden within the bright field",
      "D": "Indeterminate, because any change with probe angle excludes a valid artifact"
    },
    "answer": "B",
    "explanation": "Reporting the first count ignores the fact that the appearance depends on geometry and cannot be reproduced. Estimating hidden lines is an invented number with no method behind it. Angle dependence calls for caution and repeat assessment, but it does not erase a real pleural-origin finding in the way the indeterminate label suggests.",
    "id": 134
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "A patient has dense B-lines in several posterolateral zones, few anteriorly, small subpleural changes, and a recent long supine procedure. What is the most defensible report?",
    "options": {
      "A": "Diffuse pulmonary edema, with bilateral distribution assumed from the posterior burden",
      "B": "A basal gradient with subpleural change, where position and atelectasis must be considered",
      "C": "Normal lungs, since the anterior zones show only a few vertical artifacts and sliding is intact",
      "D": "A single positive zone, because a gradient is reported as one finding"
    },
    "answer": "B",
    "explanation": "Calling this diffuse edema assumes a uniform distribution the map does not show. Calling the lungs normal ignores the abnormal dependent zones that carry the main finding. Describing the examination as one positive zone reduces a multizone gradient to a single site and discards the distribution that matters most.",
    "id": 135
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "After a fluid bolus, a repeat scan shows fewer B-lines than the baseline. The repeat used a different probe and a wider field. What is the best conclusion?",
    "options": {
      "A": "The bolus reduced interstitial fluid, so the therapy is confirmed as effective and the fluid can continue",
      "B": "Total body water has fallen, which supports stopping further fluid",
      "C": "The numerical change cannot be trusted until probe, field, and settings are matched",
      "D": "The first scan was technically poor and should be discarded entirely"
    },
    "answer": "C",
    "explanation": "Declaring therapeutic success from a lower count ignores that a different probe and field width can change the number alone. B-lines are not a meter of total body water, so the claim about fluid balance reaches too far. A technically different baseline is still useful for describing morphology, so discarding it wastes information.",
    "id": 136
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "Which finding would most argue against calling a bilateral B-line pattern a homogeneous hydrostatic process?",
    "options": {
      "A": "An irregular pleural line with spared zones and small subpleural consolidations",
      "B": "A smooth pleural line with discrete lines confined to the dependent zones and preserved sliding throughout",
      "C": "Symmetric lines across all anterior and lateral zones in both lungs",
      "D": "Preserved lung sliding in every examined zone on both sides"
    },
    "answer": "A",
    "explanation": "A smooth pleura with lines in dependent zones is consistent with ordinary gradients and congestion. Symmetry across zones is the typical homogeneous picture and so supports it. Preserved sliding is expected in most interstitial and congestive states and does not separate one process from another.",
    "id": 137
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "A patient has severe hypoxemia, yet the lung survey shows only a few discrete B-lines and mostly A-line zones. What is the most appropriate interpretation?",
    "options": {
      "A": "Pulmonary causes are excluded, so the search should move to nonpulmonary causes such as anemia",
      "B": "A mild interstitial process explains the saturation, so no further workup of the airway is needed",
      "C": "The scan is technically invalid because B-lines should match severity",
      "D": "A low burden does not clear the lung, so airway, pleura, and perfusion still need review"
    },
    "answer": "D",
    "explanation": "Excluding pulmonary disease on sparse B-lines ignores causes such as pneumothorax, mainstem intubation, and embolic disease that produce few lines. Calling a mild interstitial process the explanation matches a small burden to a severe physiology, which is a mismatch. The scan is not invalid because artifact burden is not required to track oxygenation severity.",
    "id": 138
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "One hemithorax has many more vertical artifacts than the other after thoracic surgery. Which is the best next step?",
    "options": {
      "A": "Report generalized fluid overload because the lines meet the B-line definition",
      "B": "Confirm matched settings and zones, then look for focal consolidation, effusion, and pleural change",
      "C": "Average both sides into a single score so severity matches the protocol, ignoring any left-right asymmetry present",
      "D": "Repeat the scan after additional fluid to see whether the asymmetry resolves"
    },
    "answer": "B",
    "explanation": "A reflex diagnosis of generalized overload overlooks the marked asymmetry, which points to a regional cause. Averaging sides throws away the very distribution that carries the finding. Giving more fluid to test the pattern adds risk without a defined intervention or expected response.",
    "id": 139
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "An automated tool reports a high B-line count on a clip in which the pleural line is poorly visible and chest-wall artifact is present. What is the best response?",
    "options": {
      "A": "Accept the number because the software applies a consistent method",
      "B": "Repeat the scan with higher gain so the software detects more lines, then accept the new automated count",
      "C": "Record the count and add that the numerical output is a severity score",
      "D": "Reject the output, verify pleural identity, and preserve the native clip for review"
    },
    "answer": "D",
    "explanation": "A consistent algorithm can still count artifacts that do not arise from pleura. Increasing gain tends to create clutter, which feeds the detector more false lines. Treating the number as a severity score repeats the error of attaching a unique meaning to a count that lacks distribution and morphology.",
    "id": 140
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "A serial comparison is planned in a ventilated patient before and after a PEEP increase. Which preparation gives the most interpretable result?",
    "options": {
      "A": "Scanning only the anterior zones after the change, since they are easiest to reach and image consistently",
      "B": "Recording zones, position, probe, preset, and ventilator state before the change, then repeating them",
      "C": "Counting lines once in the best interspace before and after the change",
      "D": "Using a linear probe after and a curvilinear probe before for best resolution"
    },
    "answer": "B",
    "explanation": "Scanning only the easiest zones gives an incomplete map and cannot show redistribution. A single interspace count is sensitive to footprint and respiratory phase, so it is an unstable measure. Switching probes between examinations changes how the same zone appears and defeats a like-with-like comparison.",
    "id": 141
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "A report states \"pulmonary edema\" after a scan showing bilateral B-lines, with no cardiac, history, or pleural findings recorded. What is the main problem?",
    "options": {
      "A": "The report names an etiology from the artifact pattern without integrating other findings",
      "B": "The report should have counted the lines and given a severity grade",
      "C": "The report should have used the term white lung, which is more precise than counting separate lines",
      "D": "The report omitted a statement that lung sliding is always present"
    },
    "answer": "A",
    "explanation": "Adding a severity grade would add more precision to an unsupported label. White lung is also a sonographic description, so it does not turn the pattern into a diagnosis. Sliding is expected to be present or absent depending on the patient and is not a required phrase that rescues an unsupported etiology.",
    "id": 142
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 11,
    "question": "A confluent field in one zone resolves into separate lines when the probe is tilted slightly. Which action best fits this observation?",
    "options": {
      "A": "Call it confluent because the brightest frame is most reliable",
      "B": "Count the separate lines as the correct number for the whole zone and ignore the earlier view",
      "C": "Discard the zone, since any angle dependence makes the finding invalid",
      "D": "Reassess geometry and gain, then save clips that show the range of appearances"
    },
    "answer": "D",
    "explanation": "Choosing the brightest frame favors one view of an unstable appearance. Counting the separated lines after a tilt substitutes another unstable number for the first one. Discarding the zone throws away a pleural-origin finding that simply needs careful, reproducible description.",
    "id": 143
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "A patient is hypoxemic after abdominal surgery. A posterior basal view shows echogenic tissue above a bright curved line. Which step best confirms this is lung rather than abdominal organ?",
    "options": {
      "A": "Find the diaphragm, watch it move, and decide which side holds the tissue.",
      "B": "Increase gain until the tissue echotexture matches the adjacent liver, then name the structure.",
      "C": "Measure the largest diameter of the region and compare it with the opposite side.",
      "D": "Move the probe more anteriorly so the pleural line looks brighter and thicker on screen."
    },
    "answer": "A",
    "explanation": "Raising gain to match liver texture removes the very detail needed to tell lung from organ, and echotexture alone cannot assign the side. Measuring a diameter describes size but does not place the tissue above or below the diaphragm. Moving anteriorly samples a different region and does not clarify a basal boundary.",
    "id": 144
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "A cine of a dependent tissue-like region shows bright branching air that slides deeper into the airways with each inspiration. What does this finding most directly support?",
    "options": {
      "A": "Obstructive resorptive atelectasis with a plugged central airway.",
      "B": "Airway patency and a higher probability of pneumonia-pattern consolidation.",
      "C": "A fluid-filled bronchus that should be confirmed as a vessel with Doppler before any further description is made.",
      "D": "Proof that the cause is infectious and that antibiotics are indicated."
    },
    "answer": "B",
    "explanation": "Inspiratory air movement implies patent airways, which argues against obstruction rather than for it. Moving bright air is not an anechoic fluid-filled tube, so a vessel question does not arise. A dynamic bronchogram shifts probability but cannot establish the organism or the need for a specific treatment.",
    "id": 145
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "A report states \"no pneumonia\" after an anterior and lateral survey with no tissue-like lung. The patient has fever, hypoxemia, and focal chest symptoms, and the posterior zones were not scanned. What is the best critique?",
    "options": {
      "A": "The conclusion is correct because no tissue-like lung was seen in any scanned zone, so nothing was missed.",
      "B": "The report should have used a linear probe, which excludes central disease.",
      "C": "The conclusion claims more than an incomplete survey supports and should list zones examined.",
      "D": "The negative scan should be repeated several times until a lesion appears."
    },
    "answer": "C",
    "explanation": "A negative anterior survey does not clear lung that was never scanned, and the wording claims more than the sampled surface shows. A linear probe has less depth and cannot exclude central lesions. Repeating a negative pleural scan without new access or a new question adds no information.",
    "id": 146
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "During breathing, a branching bright structure seems to move, but the entire lung field and the rib shadows shift together. How should the bronchogram motion be classified?",
    "options": {
      "A": "Dynamic, because the branching structure changes position on the screen with every breath.",
      "B": "Static, because the structure is unchanged relative to the transducer.",
      "C": "Fluid bronchogram, because translation of the whole field suggests liquid within the airways.",
      "D": "Indeterminate, until probe motion is excluded and internal movement is shown separately."
    },
    "answer": "D",
    "explanation": "Whole-field translation is not centrifugal air movement within an airway, so calling it dynamic over-reads the clip. Calling it static assumes the motion was assessed when it could not be. Fluid bronchograms are defined by their anechoic appearance, not by the field moving.",
    "id": 147
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "A smooth, tongue-shaped tissue-like region lies inside a large anechoic pleural collection and changes shape with respiration. Which report is most defensible?",
    "options": {
      "A": "Right lower lobe pneumonia with an associated parapneumonic effusion present, so antibiotics and drainage are indicated.",
      "B": "Tissue-like lung beside pleural fluid, compatible with compression, cause unestablished.",
      "C": "A pleural mass that requires immediate needle biopsy under ultrasound guidance.",
      "D": "Normal aerated lung floating in fluid, so no further description is needed."
    },
    "answer": "B",
    "explanation": "Naming pneumonia from proximity to fluid skips the integration step and assumes infection. A mobile, compressed shape should not be called a mass, and a diagnostic clip alone does not authorize an invasive procedure. Aerated lung would not look tissue-like, so calling it normal ignores the finding.",
    "id": 148
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "After a recruitment maneuver and repositioning, a basal tissue-like region is unchanged in the same zone and plane under documented ventilation. What is the best next step?",
    "options": {
      "A": "Repeat recruitment at progressively higher pressures until the region finally reaerates fully.",
      "B": "Conclude that the region is pneumonia and start treatment on that finding alone.",
      "C": "Conclude that the earlier scan was an error and discard the baseline clip.",
      "D": "Treat the failed response as evidence and consider radiography, CT, or bronchoscopy."
    },
    "answer": "D",
    "explanation": "Escalating recruitment because tissue remains visible ignores hemodynamic and barotrauma risk and the meaning of the failed response. Persistence weakens simple atelectasis but does not prove infection. Discarding the baseline loses the comparison that made the reassessment informative.",
    "id": 149
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "A dependent smooth region shows static air bronchograms and crowding near the diaphragm after surgery. After suction and repositioning it shrinks substantially. Which statement is best supported?",
    "options": {
      "A": "Reversible collapse is supported, but one cause is unproven and infection may coexist.",
      "B": "Pneumonia is excluded because the region responded to a mechanical intervention quickly.",
      "C": "Mucus plugging is proven because suction was followed by clear reaeration.",
      "D": "The lesion was an artifact because real consolidation does not change within minutes."
    },
    "answer": "A",
    "explanation": "Response to an intervention does not exclude a coexisting infective component. Ultrasound cannot identify the removed material, so mucus plugging is an inference. Atelectatic lung can reaerate quickly, so rapid change does not make the image an artifact.",
    "id": 150
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "Which pair of findings most strongly favors pneumonia-pattern consolidation over atelectasis, while still not being diagnostic?",
    "options": {
      "A": "A smooth dependent region with crowding near the diaphragm and prompt reaeration.",
      "B": "A static bronchogram with an elevated hemidiaphragm and clear improvement after turning.",
      "C": "Irregular shred-like boundary with dynamic air bronchograms and focal adjacent B-lines.",
      "D": "A uniform tongue-like region within pleural fluid that floats with respiration."
    },
    "answer": "C",
    "explanation": "Smooth geometry with crowding and quick reaeration points toward volume loss. A static bronchogram with a high diaphragm and positional change also favors collapse. A mobile tongue of lung inside fluid is the typical picture of compression.",
    "id": 151
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "A small wedge-shaped, pleural-based hypoechoic region is seen in a patient with chest pain and a normal focused cardiac study. What is the best interpretation?",
    "options": {
      "A": "Embolic pulmonary infarction, because the wedge shape is specific for it.",
      "B": "Benign atelectasis, because a normal cardiac study removes concern about vascular disease.",
      "C": "A rib shadow, which should be ignored once the probe is slid between ribs.",
      "D": "A nonspecific peripheral finding, documented by morphology, with causes left open."
    },
    "answer": "D",
    "explanation": "Shape alone cannot diagnose infarction, and many processes make a wedge. A normal focused cardiac study does not exclude pulmonary vascular disease. Rib shadow is separated by sliding and a second plane, not dismissed without confirmation.",
    "id": 152
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "Before turning a supine patient to lateral to test reversibility of a posterior region, what should the operator do first?",
    "options": {
      "A": "Save a baseline clip, state the expected change, and plan the same zone.",
      "B": "Skip the baseline because only the repeat scan after turning is informative.",
      "C": "Increase depth on the repeat so the lesion looks smaller and easier to compare.",
      "D": "Scan a different zone afterward because the dependent region will have moved."
    },
    "answer": "A",
    "explanation": "Without a saved baseline there is nothing to compare, and the response cannot be interpreted. Changing depth alters the field and can mimic a change in size. Comparing different zones as if they were identical creates a false conclusion, so the same anatomic region should be tracked by its landmarks.",
    "id": 153
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "A patient desaturates after induction. A new dependent region of tissue-like lung with volume-loss features is seen. Which step best fits the safe approach?",
    "options": {
      "A": "Label it atelectasis, close the study, and raise the inspired oxygen concentration.",
      "B": "Confirm tube position and inflation, weigh other causes, then repeat matched views after intervention.",
      "C": "Diagnose aspiration, because dependent tissue after induction usually follows regurgitation of gastric contents.",
      "D": "Delay any intervention until the region has been mapped in every lobe by CT."
    },
    "answer": "B",
    "explanation": "Naming atelectasis and stopping skips mainstem intubation, mucus plugging, and other causes that fit the same image. Aspiration cannot be inferred from location and timing alone. Waiting for CT delays a monitored bedside step in an unstable patient and ultrasound does not need to cover every lobe first.",
    "id": 154
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "A reviewer finds a stored still image with branching bright lines and the label \"dynamic air bronchogram.\" What is the main problem?",
    "options": {
      "A": "The label is acceptable because branching lines are present within the tissue-like lung.",
      "B": "The image should be stored in color Doppler mode to prove the lines are airways.",
      "C": "One frame cannot show motion, so the dynamic label needs a cine clip.",
      "D": "The lines should be relabeled as vessels because still frames show vessels."
    },
    "answer": "C",
    "explanation": "Branching air in one frame can be static or dynamic, so presence alone does not support the label. Doppler tests flow and cannot prove an air-filled airway. Still frames can show air bronchograms, so reassigning them all to vessels is incorrect.",
    "id": 155
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 12,
    "question": "Which documentation statement best separates observation from interpretation?",
    "options": {
      "A": "Right lower lobe pneumonia on ultrasound, so treat accordingly.",
      "B": "Left basal atelectasis proven by static air bronchograms seen on ultrasound.",
      "C": "Right posterolateral tissue-like region, irregular margin, dynamic bronchograms; cause unestablished, central lung unassessed.",
      "D": "Large consolidation involving the whole lower lobe with severe functional impairment, so urgent bronchoscopy and drainage are indicated."
    },
    "answer": "C",
    "explanation": "A bare etiologic label with a treatment instruction presents interpretation as observation. Static bronchograms cannot prove atelectasis, so claiming proof overstates the sign. Whole-lobe involvement and severity cannot be read from a small accessible surface window.",
    "id": 156
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "A supine patient has a dark region on a right posterolateral view. Liver is visible, but the curved bright line above it is only partly traced. What is the best next step?",
    "options": {
      "A": "Label it a pleural effusion because it is anechoic and near the lung base, then measure maximal depth",
      "B": "Follow the diaphragm through respiration in more planes, and call the view limited if unclear",
      "C": "Raise the gain until the dark region fills in, then measure its depth for the report",
      "D": "Record the finding as ascites since a dark space is next to the liver"
    },
    "answer": "B",
    "explanation": "Following the diaphragm in more than one sweep and through respiration decides which compartment the fluid occupies, and an unresolved boundary is reported as limited. Calling it pleural fluid from darkness alone skips localization. Raising gain until the space fills in changes the image to fit a conclusion rather than answering the question. Calling it ascites from proximity to the liver makes the same untested leap in the opposite direction.",
    "id": 157
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "Which finding on a posterior base view best supports that fluid is above the diaphragm rather than below it?",
    "options": {
      "A": "A dark area beside the liver, with no visible curved boundary between them, that widens on deep inspiration",
      "B": "Strong reverberation lines beneath the chest wall on the side of the probe's marker",
      "C": "A dark area that deepens only when the gain is turned up on the screen",
      "D": "Vertebral echoes extending above the diaphragm, with liver or spleen seen below the bright curve"
    },
    "answer": "D",
    "explanation": "Spine echoes visible above the diaphragm indicate that fluid or tissue-like lung is acting as a window, and an organ below the curve confirms the compartment. A dark area beside the liver without a boundary does not place the fluid. Reverberation lines are an artifact of aerated lung and the pleural line. Depth that changes with gain describes settings, not anatomy.",
    "id": 158
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "A scan shows internal strands crossing a posterolateral basal collection in one plane only. What is the best report?",
    "options": {
      "A": "Unconfirmed septations in one plane; confirm in a second plane before describing them",
      "B": "Septated empyema, because strands in pleural fluid indicate infected material within the pleural space itself",
      "C": "Simple transudate, because most strands represent fibrin that forms during healing",
      "D": "Complex fluid of unknown type, with a safe drainage path marked on the skin"
    },
    "answer": "A",
    "explanation": "A finding seen in only one plane has not been shown to be reproducible, so it should be confirmed in a second plane before it is called a septation. Naming empyema from strands assigns composition, which ultrasound appearance cannot do. Calling it a transudate ignores that complex-looking fluid has many causes. Marking a drainage path confuses a diagnostic survey with a procedural plan.",
    "id": 159
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "After a patient is turned from supine to lateral, the posterior pleural fluid looks deeper than before. What is the most defensible interpretation?",
    "options": {
      "A": "The effusion has clearly progressed in volume since the earlier scan, so drainage planning should be escalated",
      "B": "The fluid is loculated because the shape changed when the position was changed",
      "C": "Redistribution is plausible, so recheck landmarks and cranial extent before calling progression",
      "D": "The earlier depth was wrong and the new depth should replace it in the record"
    },
    "answer": "C",
    "explanation": "Free fluid redistributes with gravity, so a deeper pocket in a new position can reflect movement rather than added volume. Checking landmarks and cranial extent tests that explanation. Calling it progression from one depth ignores position. A shape change alone does not prove loculation, because loculated fluid is the type that fails to move. Replacing the earlier value discards a valid measurement taken in a different position.",
    "id": 160
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "A report on a basal collection states, 'Anechoic, therefore transudate.' What is wrong with this statement?",
    "options": {
      "A": "Anechoic fluid is always exudate, so the label is backward",
      "B": "Echogenicity depends mainly on probe frequency and so says little about the fluid",
      "C": "Ultrasound appearance describes the fluid but does not establish its composition",
      "D": "The statement is acceptable if the effusion is bilateral and symmetrical"
    },
    "answer": "C",
    "explanation": "Appearance is descriptive: simple-looking fluid is not guaranteed to be a transudate, and complex fluid may be blood, infection, protein, cells, or organization. When composition matters, formal diagnostic evaluation is needed. Reversing the label to exudate makes the same error. Frequency is one factor among gain and attenuation, but the main flaw is naming composition. Bilateral symmetry does not supply composition either.",
    "id": 161
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "A collection shows a mobile tissue-like region floating within it, with bronchograms visible. Which description is most appropriate?",
    "options": {
      "A": "Fluid with adjacent compressed lung, described separately and checked in several planes",
      "B": "A pleural mass, because tissue-like material inside fluid is solid until proven otherwise",
      "C": "Pneumonia confirmed, because bronchograms are specific for infection of the lung",
      "D": "Ascites with a mirror artifact that duplicates the liver across the diaphragm"
    },
    "answer": "A",
    "explanation": "Mobile tissue with bronchograms fits compressed or atelectatic lung, and fluid and lung should be described separately across planes. Calling it a mass ignores its motion and continuity with lung. Bronchograms alone do not confirm pneumonia, since intrinsic consolidation may or may not coexist. Ascites and mirror artifact belong below the diaphragm and would not float mobile lung above it.",
    "id": 162
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "Which measurement approach is most defensible for following a pleural collection over several days?",
    "options": {
      "A": "Convert the maximum depth to milliliters with a published equation and compare the daily totals across windows",
      "B": "Record the deepest point from whichever window looks best on each day",
      "C": "Estimate volume only when the fluid looks anechoic, then use impression when it does not",
      "D": "Repeat the same position, plane, landmark, respiratory phase, and measurement method each time"
    },
    "answer": "D",
    "explanation": "Trending is only valid when the conditions are comparable, so side, position, probe plane, landmark, and phase are held constant. Converting depth to volume applies an equation outside the conditions it was developed for. Choosing the best window each day changes the measurement site and breaks comparison. Switching between measuring and impression makes the series internally inconsistent.",
    "id": 163
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "A radiograph-free bedside scan shows a small, fixed, septated pocket high on the lateral chest wall. A colleague asks whether it can be drained safely. What is the best answer?",
    "options": {
      "A": "Yes, since the pocket appears in two separate planes, a safe needle path is therefore already established",
      "B": "A diagnostic scan does not give a safe path; separate real-time procedural assessment is required",
      "C": "Yes, if the skin is marked at the pocket and the patient stays in the same position",
      "D": "No, because any septated pocket is contraindicated for drainage in every setting"
    },
    "answer": "B",
    "explanation": "Visibility in two planes supports the diagnosis but not the route of a needle, which requires its own real-time assessment of lung, diaphragm, chest wall, vessels, and respiration. Marking the skin carries a diagnostic landmark into a procedure without reassessment. Declaring drainage always contraindicated overstates the case, because the issue is how and by whom the path is assessed.",
    "id": 164
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "A patient develops dyspnea after surgery, and a new basal anechoic space is found. Which action best fits the chapter's approach?",
    "options": {
      "A": "Report volume overload and begin treatment based on the appearance of the fluid on screen",
      "B": "Confirm diaphragm, side, and pleural location, then integrate blood loss, hemodynamics, and other data",
      "C": "Assume hemorrhage at once, because any new postoperative fluid should be treated as blood until proven otherwise",
      "D": "Repeat the scan hourly and use the measured depth to decide the cause of the fluid"
    },
    "answer": "B",
    "explanation": "Several explanations fit new postoperative fluid, including redistribution, hemorrhage, inflammatory fluid, and a preexisting effusion newly seen, and echogenicity cannot separate them. Localizing first and integrating the wider clinical picture is the sound sequence. Naming volume overload from the image skips integration. Assuming blood is as unsupported as assuming any single cause. Serial depths cannot identify the cause on their own.",
    "id": 165
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "A large effusion is seen in a patient with minimal symptoms, while another patient with a small effusion is severely dyspneic. What does this show?",
    "options": {
      "A": "Ultrasound size does not determine physiologic effect, so the wider assessment matters",
      "B": "The small effusion must be loculated and therefore more dangerous than its size suggests",
      "C": "The large effusion has to be wrongly localized, since symptoms should follow its size",
      "D": "Symptoms are unreliable, so management should follow measured depth alone"
    },
    "answer": "A",
    "explanation": "Respiratory reserve, lung disease, consolidation, cardiac function, and nonthoracic causes all influence symptoms, and a large effusion may be chronic and tolerated. Loculation is not implied by a small size. A mismatch does not prove mislocalization. Following depth alone ignores the clinical picture the scan is meant to support.",
    "id": 166
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "After a clinician drains a pleural collection, a repeat scan shows a smaller dark space. What can be concluded from this scan alone?",
    "options": {
      "A": "Drainage was complete and the lung has reexpanded fully behind the smaller dark space, so follow-up is unnecessary",
      "B": "Symptoms should have resolved, so no other imaging or assessment is needed afterward",
      "C": "The effusion was simple fluid since it was drained so easily",
      "D": "Complete drainage cannot be inferred without integrating output, respiratory status, and other data"
    },
    "answer": "D",
    "explanation": "A smaller visible space does not prove complete drainage, residual loculations may lie outside the window, and the lung may not reexpand at once. Output volume, respiratory status, and hemodynamics must be integrated. Assuming symptoms resolved skips the clinical response. Ease of drainage says nothing about fluid type, which ultrasound appearance also cannot establish.",
    "id": 167
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 13,
    "question": "A report states 'Pleural effusion' after one dark triangle was seen in a single plane, with no liver visible. Which correction fits best?",
    "options": {
      "A": "Add the estimated volume so that the report is complete",
      "B": "Describe a candidate basal fluid space, name the missing boundary, and report the study as limited",
      "C": "Change the wording to ascites because no thoracic lung was identified",
      "D": "Leave the report as written, since a dark triangle at the base is typical of effusion"
    },
    "answer": "B",
    "explanation": "When the diaphragm and abdominal organ are not shown, the location is uncertain, and the honest wording names the candidate space and the missing boundary. Adding a volume builds size language on an unsecured location. Switching to ascites is just as unsupported as the original label. A typical-looking dark triangle is exactly what low gain and artifact can imitate.",
    "id": 168
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "A supine patient has sudden desaturation after a central line. The anterior pleural line is clear, with lung sliding present at the right second interspace. What does this finding support?",
    "options": {
      "A": "Pneumothorax is excluded beneath that probe position, but unscanned lateral zones remain unassessed.",
      "B": "Pneumothorax is excluded on the whole right side because the anterior zone is the least dependent.",
      "C": "Pneumothorax is likely, since sliding at one site suggests air is tracking elsewhere in the pleura.",
      "D": "The study is nondiagnostic because sliding cannot be judged without an M-mode tracing at the same site."
    },
    "answer": "A",
    "explanation": "Sliding shows that visceral and parietal pleura touch at the scanned site, so air cannot lie directly beneath the probe there. It does not clear lateral or posterior zones, which is why extending the whole-side conclusion is wrong. Sliding at one site does not suggest air elsewhere, and M-mode is only an adjunct, so a clear B-mode clip is already diagnostic locally.",
    "id": 169
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "Immediately after intubation, right anterior sliding is seen and left anterior sliding is absent. A left lung pulse is visible, and capnography is normal. What is the best next step?",
    "options": {
      "A": "Perform immediate left needle decompression because absent sliding has confirmed a tension pneumothorax.",
      "B": "Search the left lateral chest for a lung point before touching the airway or ventilator.",
      "C": "Withdraw the tube slightly and repeat the left sites for returning sliding with bilateral inflation.",
      "D": "Repeat the scan after five minutes of unchanged ventilation to see whether sliding returns on its own."
    },
    "answer": "C",
    "explanation": "A lung pulse shows the pleura are still touching, so mainstem placement is the leading explanation and the correct step is correcting tube depth and rescanning the same sites. Decompression treats air that the pulse argues against. Hunting for a lung point delays the fix, and waiting without a change in ventilation leaves the cause in place.",
    "id": 170
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "An M-mode line through the pleura shows parallel horizontal lines from top to bottom, with no granular pattern. A learner reports pneumothorax. What is the most accurate response?",
    "options": {
      "A": "Agree, because the barcode pattern is specific for air between the pleural layers.",
      "B": "Agree, but only if the pattern appears at two or more intercostal spaces on that side.",
      "C": "Disagree, because a barcode pattern appears when the M-mode line crosses a rib shadow.",
      "D": "Barcode shows absent motion along that line and does not identify the cause of it."
    },
    "answer": "D",
    "explanation": "The barcode pattern documents absent motion at the sampled line, which may come from apnea, adhesions, mainstem intubation, or a poorly placed line, so it needs other signs before air is named. It is not specific for pleural air, repeating it at more spaces does not change what it means, and it does not require a rib shadow.",
    "id": 171
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "A stable patient develops chest pain after a thoracic procedure. Sliding and B-lines are present at the symptomatic anterior site, but the lateral and posterior zones were not scanned. What should the report say?",
    "options": {
      "A": "No pneumothorax is present on the examined side and further imaging is unnecessary.",
      "B": "Pneumothorax is unlikely at the scanned anterior site, with unscanned regions noted as limits.",
      "C": "Findings are indeterminate because B-lines and sliding together cannot exclude air in any location.",
      "D": "A small pneumothorax is probable because sliding was found at only one scanned site."
    },
    "answer": "B",
    "explanation": "The report should be bounded to what was examined: apposition signs argue against air at that site and the unsampled regions are stated. Calling the whole side clear overreaches from a focused survey. Sliding with B-lines is reliable local evidence, so the study is not indeterminate there. One normal site does not make a small pneumothorax probable.",
    "id": 172
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "During one-lung ventilation for thoracic surgery, sliding is absent over the nonventilated lung while a lung pulse is clearly present. How should this be interpreted?",
    "options": {
      "A": "It is an expected pattern with a retained apposition sign, and it does not suggest pneumothorax.",
      "B": "It indicates a lung point at the pleural line and needs needle decompression of that side before imaging.",
      "C": "It suggests the double-lumen tube has migrated and the ventilated lung is now collapsed.",
      "D": "It makes the scan nondiagnostic, so pleural signs on that side should not be interpreted."
    },
    "answer": "A",
    "explanation": "A deflated, nonventilated lung produces no respiratory sliding, but cardiac pulsation still moves the touching pleura, so the lung pulse supports apposition and is expected. It is not a lung point and does not call for decompression. Tube migration would show changes on the ventilated side, and the scan is still informative because the pulse is readable.",
    "id": 173
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "A learner sees a shimmering transition near the left cardiac border that appears with each heartbeat and stays when the patient holds respiration. What is the best interpretation?",
    "options": {
      "A": "A true lung point, since the transition alternates between two pleural states at one location.",
      "B": "A lung point that is valid only after repeating the finding with M-mode through the border.",
      "C": "Probable bulla, because bullae also produce alternating transitions next to the heart.",
      "D": "A cardiac impulse artifact, not a lung point, because it does not follow respiration."
    },
    "answer": "D",
    "explanation": "A real lung point follows breathing. A change timed to the heartbeat that persists during a breath hold is cardiac, and cardiac motion near the left chest is a known source of false transitions. Calling it a true lung point ignores the timing. M-mode cannot make a cardiac artifact respiratory, and labeling it a bulla adds an unsupported diagnosis.",
    "id": 174
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "Subcutaneous emphysema after trauma produces bright superficial reverberation, and the ribs and pleural line cannot be seen at the chest wall. The patient is stable. What is the best response?",
    "options": {
      "A": "Report absent sliding at that site and recommend pleural drainage on the affected side without further imaging.",
      "B": "Increase gain and apply M-mode through the reverberating tissue to find a motion pattern.",
      "C": "Report that the site is nondiagnostic and use another imaging method or a clinical pathway.",
      "D": "Treat the superficial vertical lines as B-lines and conclude the pleura are apposed."
    },
    "answer": "C",
    "explanation": "Where the pleural line is not identified, no sliding conclusion is valid, so the site should be called nondiagnostic and another method used. Reporting absent sliding there invents a finding. M-mode through an unidentified interface only gives a pattern that looks pleural, and superficial vertical artifacts are not pleural B-lines.",
    "id": 175
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "A ventilated patient becomes hypotensive and hypoxemic minutes after a central line. Anterior scanning on one side shows no sliding and no pulse, and a respiratory lung point is seen laterally. What is the appropriate action?",
    "options": {
      "A": "Obtain a CT scan first, since a lung point alone is too variable to guide treatment.",
      "B": "Complete a bilateral posterior survey to document the full extent before deciding on treatment.",
      "C": "Wait for a repeat scan at ten minutes to confirm that the pattern remains stable.",
      "D": "Treat as tension pneumothorax now, since the combined pattern fits and delay is harmful."
    },
    "answer": "D",
    "explanation": "A coherent combination of absent sliding, absent pulse, and a validated lung point in an unstable patient supports immediate treatment, and the scan should not postpone it. Transport for CT, an extended survey, and a timed repeat each add delay in a patient whose clinical picture is already sufficient.",
    "id": 176
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "Two studies of pneumothorax ultrasound report very different sensitivities, one from hospital trauma and one from prehospital trauma. How should a clinician use these numbers?",
    "options": {
      "A": "Average the two figures to obtain a single portable estimate for all clinical settings.",
      "B": "Treat each estimate as setting dependent, shaped by operator, protocol, size, and reference standard.",
      "C": "Use the higher figure because it comes from better-controlled conditions.",
      "D": "Disregard both figures because specificity values from meta-analyses cannot guide an individual patient."
    },
    "answer": "B",
    "explanation": "Pooled estimates depend on operator experience, protocol coverage, environment, pneumothorax size, and the reference standard, so they are not interchangeable constants. Averaging hides these differences, always choosing the higher number ignores the setting, and rejecting the data wastes evidence that does guide how a negative limited scan should be trusted.",
    "id": 177
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "A patient with prior pleurodesis has absent sliding at a surgical scar, with local B-lines present and the pattern unchanged from earlier scans. What is the most reasonable interpretation?",
    "options": {
      "A": "A new pneumothorax, because absent sliding at a previously normal site is diagnostic.",
      "B": "A baseline adhesion pattern, with B-lines arguing against air directly beneath the probe.",
      "C": "A false lung point, because B-lines cannot coexist with a scar over the pleura.",
      "D": "An uninterpretable study, because pleurodesis makes every pleural sign unreliable on that side."
    },
    "answer": "B",
    "explanation": "Adhesion or pleurodesis can fix the pleura and abolish sliding in a region, and local B-lines show contact there, so the unchanged baseline pattern explains the finding. Calling it new air ignores the history and the B-lines. B-lines can coexist with scars, and the study is still useful because the other signs and zones remain readable.",
    "id": 178
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "The same chest is scanned by two sonographers, and one reports a lung point that moves when the probe is rocked but not with breathing. What should the supervisor conclude?",
    "options": {
      "A": "The finding is valid because it is reproducible by the operator across several probe angles.",
      "B": "The finding is a probe-created transition, so it should not be reported as a lung point.",
      "C": "The finding is valid if M-mode through the transition shows alternating seashore and barcode.",
      "D": "The finding shows a diaphragm boundary, which confirms pneumothorax at the lung base."
    },
    "answer": "B",
    "explanation": "A real lung point stays at one pleural location and tracks respiration while the probe is steady. A transition that follows the operator's hand is a probe artifact and should be downgraded. Reproducibility by the operator is the problem, not proof, M-mode cannot turn a hand-created pattern into a respiratory one, and a diaphragm boundary is another recognized false transition.",
    "id": 179
  },
  {
    "domain": "lung_ultrasound",
    "chapter": 14,
    "question": "A stable ventilated patient has a limited negative scan at one anterior zone, but suspicion for a small pneumothorax remains high after a thoracic procedure. What is the best plan?",
    "options": {
      "A": "Use another imaging method or widen the survey, since a limited negative scan cannot exclude small air.",
      "B": "Accept the negative result and stop, because absent sliding was not documented at any scanned anterior site.",
      "C": "Repeat the same anterior zone several times, since repeated sampling gradually raises sensitivity.",
      "D": "Defer further evaluation until a lung point appears on a later routine scan of that site."
    },
    "answer": "A",
    "explanation": "A negative limited scan covers only the sampled zone and cannot exclude small, loculated, or occult air, so a stable patient with high suspicion benefits from wider scanning or radiography or CT. Stopping accepts an overreaching negative. Resampling one site adds little, and waiting for a lung point to appear leaves the question unanswered.",
    "id": 180
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "During a hypotensive episode, the apical four chamber view shows a short, round LV that appears vigorous, with an RV of similar size. What is the best next step?",
    "options": {
      "A": "Report a hyperdynamic LV with a normal RV and continue the planned fluid bolus.",
      "B": "Raise the gain until the endocardial border looks thicker, then judge function from the brighter image.",
      "C": "Slide laterally or inferiorly toward the true apex, lengthen the LV, and compare with parasternal views.",
      "D": "Place an M-mode cursor through the shortened cavity to measure fractional shortening and report the value."
    },
    "answer": "C",
    "explanation": "Reporting a hyperdynamic LV accepts a foreshortened plane, which exaggerates emptying and distorts chamber ratio. Raising gain replaces anatomy with noise and does not recover the missing apical length. An M-mode cursor through a truncated, oblique cavity yields precise but invalid dimensions. Moving toward the true apex and cross-checking against parasternal views corrects the geometry first.",
    "id": 181
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "In a short-axis view the LV looks oval and only one papillary muscle is visible. What does this most likely indicate?",
    "options": {
      "A": "An oblique plane or the wrong level, so the slice should be reacquired before interpretation.",
      "B": "A normal midventricular slice, so septal motion can be judged without further adjustment of the probe.",
      "C": "Regional wall thickening of the lateral wall, which should be reported as an acute abnormality.",
      "D": "Excess gain washing out the endocardium, which is fixed by narrowing the sector width."
    },
    "answer": "A",
    "explanation": "A normal midventricular slice is near circular with both papillary muscles, so an oval cavity with one muscle does not qualify. Calling a regional abnormality from this slice treats geometry as pathology. Excess gain produces noise in the cavity but does not make a circular LV oval or hide one papillary muscle. An oblique plane or wrong level explains both findings and calls for reacquisition.",
    "id": 182
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "In parasternal long axis, a dark space appears behind the heart. Which finding best supports pericardial rather than pleural fluid?",
    "options": {
      "A": "The space is dark only at high gain and disappears at a lower gain setting.",
      "B": "The space lies posterior to the descending thoracic aorta and extends beyond the pericardium.",
      "C": "The space appears in this plane alone and is absent in every other plane obtained.",
      "D": "The space lies anterior to the descending thoracic aorta and persists in another window."
    },
    "answer": "D",
    "explanation": "A space that appears only at high gain is more likely gain artifact than fluid. A collection posterior to the descending aorta fits pleural fluid, not pericardial fluid. A finding confined to one uncertain plane should not be labeled pericardial fluid and needs reconciliation. A collection anterior to the aorta that persists across windows has the expected relationship and supports pericardial fluid.",
    "id": 183
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "After abdominal surgery, parasternal and apical views are adequate, but a dressing prevents any subcostal imaging. How should this be documented?",
    "options": {
      "A": "Subcostal view normal by inference because the other three windows showed no abnormal findings at all.",
      "B": "Subcostal view not obtained because of the dressing, with conclusions limited to the adequate windows.",
      "C": "Subcostal view technically difficult, with the study described as a complete four-window survey.",
      "D": "Subcostal view omitted from the report because the other windows already answered the question."
    },
    "answer": "B",
    "explanation": "Inferring a normal subcostal view converts missing evidence into a negative result. Calling the study a complete survey while a window is absent overstates its scope, and \"technically difficult\" without a named reason is not reviewable. Leaving the view out of the report hides the limitation from the next clinician. Naming the view as not obtained, with the reason, keeps the conclusion bounded.",
    "id": 184
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "The apical view suggests RV enlargement, but parasternal and subcostal views do not. What is the best response?",
    "options": {
      "A": "Average the chamber ratios from the three views and report the resulting combined estimate as the answer.",
      "B": "Recheck foreshortening and rotation in the apical view, then reacquire and compare at matched phases.",
      "C": "Report RV enlargement because the apical view is the most dramatic and shows all chambers.",
      "D": "Report a normal RV because two views disagree with the apical view in this patient."
    },
    "answer": "B",
    "explanation": "Averaging discordant images produces a number no plane supports. Choosing the most dramatic view lets one possibly off-axis image outweigh the others. Voting by majority also skips the question of which plane is valid. Rechecking the apical geometry and reacquiring at matched phases tests whether the first impression was geometric.",
    "id": 185
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "A patient in atrial fibrillation has a vigorous contraction after a pause on the stored clip. What is the best approach to judging LV function?",
    "options": {
      "A": "Use the postpause beat because its larger stroke gives the clearest view of the ventricle for judging function.",
      "B": "Freeze the end-systolic frame of the most vigorous beat and report global function from it.",
      "C": "Defer all assessment until the rhythm is controlled with medication and an ECG is repeated.",
      "D": "Record a longer clip, compare several representative cycles, and note the rhythm in the report."
    },
    "answer": "D",
    "explanation": "A postpause beat is unusually vigorous and does not represent global function. A single end-systolic frame ignores beat-to-beat variability and the rest of the cycle. Deferring assessment until the rhythm changes delays information that a longer clip can still provide. Comparing several representative cycles and naming the rhythm gives a defensible qualitative impression.",
    "id": 186
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "A patient is in cardiac arrest, and a focused cardiac view is wanted to look for a reversible cause. How should the scan be done?",
    "options": {
      "A": "Preselect the window and settings, then capture the cine during the planned rhythm check.",
      "B": "Request a longer pause in compressions so a complete four-window study can be recorded.",
      "C": "Wait until return of circulation, because imaging during arrest cannot be interpreted.",
      "D": "Scan continuously over the chest during compressions and decide on prognosis from the first clear frame."
    },
    "answer": "A",
    "explanation": "Lengthening pauses for imaging harms the patient, since ultrasound must not prolong them. Waiting for return of circulation gives up the chance to find a reversible cause during the arrest. Deciding prognosis from one frame is unsafe, because a single low-quality image must not end resuscitation. Preparing the view in advance and acquiring during the rhythm check answers the question without delaying care.",
    "id": 187
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "In short axis you want to move from the mitral valve level to the papillary muscle level without changing the cardiac center. Which probe movement is most appropriate?",
    "options": {
      "A": "Slide the probe to a different interspace to change the acoustic window.",
      "B": "Rotate the probe a further quarter turn to change the principal axis.",
      "C": "Tilt the beam from base toward apex while keeping the same center.",
      "D": "Rock the probe to move the beam along the long axis of the heart."
    },
    "answer": "C",
    "explanation": "Sliding changes the acoustic entrance and may move the image to a new window unintentionally. Rotating changes the principal axis, so a further quarter turn would leave short axis altogether. Rocking centers the cavity within the plane and does not change the slice level. Tilting from base toward apex changes the level while keeping the same center.",
    "id": 188
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "Which situation most clearly goes beyond a basic focused cardiac examination and calls for comprehensive echocardiography?",
    "options": {
      "A": "A small pericardial collection visible in two adequate windows in a stable patient with no hemodynamic concern.",
      "B": "A foreshortened apical view that is corrected after sliding laterally toward the apex.",
      "C": "A limited subcostal window caused by a dressing when the other views agree.",
      "D": "Suspected significant valvular disease that requires spectral Doppler and quantitative hemodynamics."
    },
    "answer": "D",
    "explanation": "A collection seen in two adequate windows fits the focused scope. A foreshortened view that improves with probe movement is a technical problem, not a complex one. A limited window with agreeing views is documented as limited and does not need formal imaging. Significant valvular disease and quantitative hemodynamics need Doppler assessment outside basic POCUS.",
    "id": 189
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "Which report best reflects a bounded, reviewable focused cardiac study?",
    "options": {
      "A": "PLAX and mid-papillary PSAX adequate, apical view foreshortened, subcostal limited by dressing, RV comparison limited.",
      "B": "Echo normal, no further imaging or formal echocardiography needed, since the patient tolerated the scan comfortably throughout",
      "C": "Poor function noted on technically difficult windows, so formal echocardiography is recommended in all cases.",
      "D": "Four views obtained with good global function and a normal RV, with no limitations recorded."
    },
    "answer": "A",
    "explanation": "\"Echo normal\" gives no scope or confidence and ignores which windows were seen. \"Poor function\" on difficult windows names no reason and gives no usable limitation. Reporting four good views with no limitations is unsupported when the study had an unobtained or limited window. The bounded report names each view, its adequacy, and what remains unanswered.",
    "id": 190
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "The LV cavity appears small with thick-looking walls, and the blood pool is filled with echoes. What is the best correction before interpreting?",
    "options": {
      "A": "Increase the gain further so the walls appear more distinct from the cavity.",
      "B": "Reduce the gain until blood is mostly dark, then recheck depth, focus, and endocardial definition.",
      "C": "Switch to color Doppler to determine whether the cavity is truly small.",
      "D": "Accept the appearance as hypovolemia because small cavities are a typical finding in that clinical state."
    },
    "answer": "B",
    "explanation": "More gain adds noise and further shrinks the apparent cavity. Color Doppler does not repair a two-dimensional image distorted by gain. Accepting hypovolemia treats an image artifact as physiology. Lowering gain until blood is dark restores the endocardial border, and depth and focus are then rechecked.",
    "id": 191
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 15,
    "question": "After a fluid bolus, a second scan seems to show improved LV function, but the first scan was foreshortened and ventilator settings changed. What is the best conclusion?",
    "options": {
      "A": "Function improved because the second view is longer and shows a more vigorous cavity.",
      "B": "Function was unchanged because the labels on both studies describe the LV as grossly normal.",
      "C": "Comparability is limited, so the apparent change cannot be attributed to the fluid.",
      "D": "Function worsened because the ventilator changes would be expected to lower filling in every patient."
    },
    "answer": "C",
    "explanation": "A longer second view may simply be a less foreshortened plane, not a true change. Comparing labels instead of source clips hides differences in plane and beat. Assuming that ventilator changes worsen function in every patient assigns a direction the images do not support. Different geometry and ventilation make comparability weak, so the limitation should be reported instead of a trend.",
    "id": 192
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "A patient is hypotensive after induction. Parasternal long axis shows a small LV with brisk inward motion, but the apex is cut off. What is the best next step?",
    "options": {
      "A": "Report hypovolemia and give a fluid bolus because the cavity looks nearly empty.",
      "B": "Declare hyperdynamic function from the long-axis clip alone and move on to the next task.",
      "C": "Reacquire the plane, add a papillary short-axis view, and confirm over several beats.",
      "D": "Calculate a precise ejection fraction from the clip by estimating the end-systolic cavity."
    },
    "answer": "C",
    "explanation": "Reacquiring and confirming in an orthogonal plane tests whether the first impression survives a change of view. Naming hypovolemia and bolusing treats a small vigorous cavity as proof of a cause, which it is not. Declaring hyperdynamic from one clipped long-axis view relies on a single plane with a missing apex. A numeric fraction from an incomplete, possibly foreshortened view implies precision the image cannot support.",
    "id": 193
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "The apical four-chamber view looks short, round, and vigorous. Parasternal views show a larger, less vigorous LV. Which interpretation is most appropriate?",
    "options": {
      "A": "The apical view is probably foreshortened, so reacquire the true apex first.",
      "B": "The apical view is sharper, so it should override the parasternal impression of reduced motion.",
      "C": "The two views average out, so call function broadly preserved with moderate confidence overall.",
      "D": "Regional ischemia is confirmed because two views disagree about the degree of inward motion."
    },
    "answer": "A",
    "explanation": "A short, round apical cavity is the typical signature of foreshortening, which flatters function, so the probe should be moved toward the anatomical apex. Preferring the sharper image ignores that a crisper foreshortened view is weaker evidence than a valid one. Averaging incompatible images hides the discordance instead of resolving it. Disagreement between views first suggests acquisition error and does not itself confirm regional disease.",
    "id": 194
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "A small LV shows marked inward motion, wall thickening, and a very small end-systolic cavity in two adequate views during tachycardia. Which statement is best supported?",
    "options": {
      "A": "The finding proves hypovolemia, so a fluid bolus is clearly indicated right now.",
      "B": "The finding excludes cardiomyopathy because vigorous thickening does not coexist with disease.",
      "C": "The ejection fraction is therefore at least a specific normal value for this patient.",
      "D": "A hyperdynamic small-cavity pattern is present; assess loading, rate, and obstruction next."
    },
    "answer": "D",
    "explanation": "The observation is a hyperdynamic small-cavity pattern, which directs attention to preload, afterload, rate, vasodilation, and possible outflow obstruction without naming a cause. Proving hypovolemia from this appearance overreaches because the pattern also occurs with low afterload and high-output states. Vigorous thickening does not exclude underlying disease elsewhere. A specific fraction cannot be stated from a qualitative visual assessment.",
    "id": 195
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "Hypotension and poor perfusion persist, yet the LV looks broadly preserved in adequate views. What should the report state?",
    "options": {
      "A": "Normal EF, so the shock is noncardiac and cardiac evaluation can stop here.",
      "B": "Preserved-appearing global motion, with the focused survey continuing for other shock causes.",
      "C": "Preserved function, which confirms vasodilation as the sole mechanism of the low pressure.",
      "D": "Normal cardiac output, since a preserved fraction means adequate forward flow to the tissues."
    },
    "answer": "B",
    "explanation": "Preserved global motion narrows one possibility but leaves RV failure, tamponade physiology, valve disease, obstruction, hemorrhage, ischemia, and low stroke volume open, so the survey continues. Labeling normal EF and stopping closes the differential too early. Calling vasodilation the sole mechanism is an unsupported cause. Equating a preserved fraction with adequate output confuses a fraction of end-diastolic volume with absolute flow.",
    "id": 196
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "During atrial fibrillation, one beat following a long filling interval shows forceful contraction. Which approach gives the most reliable global category?",
    "options": {
      "A": "Use the strongest beat as the baseline since it shows the best achievable contraction of the ventricle.",
      "B": "Average the strongest and weakest beats and report that as the global category.",
      "C": "Compare beats with similar preceding intervals, reporting indeterminate if variability persists.",
      "D": "Wait for rhythm control, then classify function only from the first frame of the clip."
    },
    "answer": "C",
    "explanation": "Comparing beats with similar preceding intervals over several cycles reduces the effect of beat-to-beat preload, and an unstable series is honestly reported as indeterminate. Using the strongest beat picks the clip that best supports an expected answer. Averaging extremes produces a number that no real beat displays. Delaying all assessment is unnecessary, and a single frozen frame cannot show cavity change.",
    "id": 197
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "A learner estimates function from how fast the heart seems to move on a probe-shifting clip. What is the main flaw?",
    "options": {
      "A": "Speed of motion is meaningful only when the frame rate exceeds the heart rate.",
      "B": "Translation and probe motion can mimic contraction, so compare thickening and cavity change.",
      "C": "Fast movement is expected in reduced function, so the learner should call it reduced without further comparison.",
      "D": "The learner should have measured a fractional shortening percentage before any judgment."
    },
    "answer": "B",
    "explanation": "Whole-heart translation, probe movement, and tethering can look dramatic without effective contraction, so the endocardial border must be tracked relative to the wall while end diastole is compared with end systole. A frame-rate rule is not the issue here. Fast movement does not indicate reduced function. Fractional shortening is itself unreliable with poor alignment, so measuring it would not repair a flawed acquisition.",
    "id": 198
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "Which statement correctly distinguishes ejection fraction from fractional shortening?",
    "options": {
      "A": "Both describe the same volume change and differ only in the units used for reporting.",
      "B": "Fractional shortening uses stroke volume, while ejection fraction uses a linear wall measurement taken in one plane.",
      "C": "Fractional shortening is a volume fraction and ejection fraction is a linear change.",
      "D": "Ejection fraction is a volume fraction; fractional shortening is a linear change needing alignment."
    },
    "answer": "D",
    "explanation": "Ejection fraction is stroke volume over end-diastolic volume, a three-dimensional quantity, whereas fractional shortening is the relative change in a linear dimension and depends on correct alignment and geometry. They are not the same quantity in different units. Assigning stroke volume to fractional shortening reverses the definitions, and calling fractional shortening a volume fraction does the same.",
    "id": 199
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "A very small, vigorous LV ejects most of its end-diastolic volume, yet blood pressure and perfusion are poor. What does this illustrate?",
    "options": {
      "A": "A high fraction of a small volume can still mean low forward flow.",
      "B": "Hyperdynamic function implies adequate output, so another cause outside the heart is certain.",
      "C": "The measured fraction must be wrong because small cavities cannot generate a high fraction.",
      "D": "Ejection fraction measures tissue perfusion, which is why perfusion should have been normal."
    },
    "answer": "A",
    "explanation": "Ejection fraction is a fraction of whatever volume filled the ventricle, so a tiny cavity can eject nearly all of it and still deliver little absolute flow. Assuming adequate output from vigorous motion is the error being taught. Small cavities can in fact eject a large fraction, so the finding is plausible. The fraction describes emptying, not perfusion of tissue.",
    "id": 200
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "After a vasopressor infusion is started, the LV looks less vigorous on follow-up. What is the most defensible interpretation?",
    "options": {
      "A": "New cardiomyopathy has developed, and the earlier study was falsely reassuring to the team.",
      "B": "The change may reflect higher afterload, so matched planes and pressure are needed.",
      "C": "Contractility has improved because the LV now empties less and appears calmer overall.",
      "D": "The follow-up is invalid because any intervention prevents comparison with the baseline clips."
    },
    "answer": "B",
    "explanation": "Raised afterload can reduce emptying without a change in intrinsic contractility, so the comparison needs matched planes, recorded pressure, and vasoactive therapy. Diagnosing cardiomyopathy from one load-affected clip overreads the change. Less emptying does not mean better contractility. Serial comparison remains useful when conditions are documented, so the follow-up is not invalid.",
    "id": 201
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "In a paced patient, the septum moves early and paradoxically while the rest of the LV thickens normally. What is the best conclusion?",
    "options": {
      "A": "Global function is severely reduced because abnormal septal motion defines a reduced global pattern.",
      "B": "The abnormal septum shows RV failure, so the LV itself needs no further assessment here.",
      "C": "Global LV function is normal, and the septal motion can be ignored without any comment.",
      "D": "Asynchrony limits a global label, so describe it, review planes, and escalate if unstable."
    },
    "answer": "D",
    "explanation": "Pacing and conduction delay create regional timing differences that do not equal uniform loss of contractility, so the finding should be described with its limitation and escalated if a stable category is not possible. Calling function severely reduced treats one abnormal septum as a complete global measure. Blaming the RV skips the LV question. Ignoring the septum conceals a finding that affects reliability.",
    "id": 202
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "A report states a specific ejection fraction from a single foreshortened apical clip with poor borders. Which critique is most accurate?",
    "options": {
      "A": "The value is acceptable because it falls within the usual range for a healthy ventricle.",
      "B": "The number should have been reported as fractional shortening instead of an ejection fraction.",
      "C": "Numeric fraction needs valid borders and planes, so a qualitative category fits better.",
      "D": "The report should add a regional coronary territory to compensate for the poor borders."
    },
    "answer": "C",
    "explanation": "A formal fraction needs defined endocardial borders, nonforeshortened apical planes, end-diastolic and end-systolic tracing, and a validated method, none of which this clip provides, so a bounded qualitative statement or a nondiagnostic report fits better. Plausibility of the value does not make it valid. Fractional shortening is also unreliable with poor alignment. Naming a coronary territory adds precision the study cannot support.",
    "id": 203
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 16,
    "question": "A previously stable patient suddenly shows poor LV motion on a deeper, lower frame rate clip. What should happen first?",
    "options": {
      "A": "Start an inotrope immediately because poor motion confirms acute ischemic myocardial failure.",
      "B": "Verify the clip is not off axis, then compare with baseline using matched windows.",
      "C": "Record a precise reduced ejection fraction so the team can track recovery after any treatment given.",
      "D": "Disregard the clip entirely because anesthesia lowers apparent wall motion in most patients."
    },
    "answer": "B",
    "explanation": "Depth, frame rate, axis, and rhythm can each make motion look worse, so the first step is to confirm the finding with matched views against the stored baseline while treating the instability. Committing to an inotrope presumes a cause that global motion cannot identify. A precise fraction is unsupported from a degraded clip. Dismissing the clip entirely could miss a real, important change.",
    "id": 204
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "A ventilated patient becomes hypotensive. An apical four-chamber view shows the RV larger than the LV, but the apex is cut off and the LV looks short. What is the best next step?",
    "options": {
      "A": "Record a pulmonary embolism pattern and notify the surgeon, since RV enlargement with hypotension is specific.",
      "B": "Measure TAPSE on the foreshortened image and accept a normal value as clearing the chamber.",
      "C": "Reacquire a true four-chamber view and confirm the finding in short-axis or subcostal windows.",
      "D": "Slide the probe further medially until the RV fills the sector, then compare chambers."
    },
    "answer": "C",
    "explanation": "Calling pulmonary embolism from one foreshortened image treats a nonspecific sign as an etiologic diagnosis. A TAPSE taken on a truncated plane samples one component on an invalid image and cannot clear the chamber. Sliding medially enlarges the apparent RV and shrinks the LV, which is the acquisition error that creates false enlargement. Reacquiring a coherent plane and confirming it in a second window is the sound step.",
    "id": 205
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "A midventricular short-axis clip shows a D-shaped LV with flattening most evident in diastole, an enlarged RV, and preserved free-wall motion. Which interpretation is most defensible?",
    "options": {
      "A": "Right-ventricular volume stress is supported, and the cause remains unresolved.",
      "B": "Chronic thromboembolic pulmonary hypertension is established as the diagnosis by this septal pattern.",
      "C": "A pressure contribution is excluded because free-wall motion is preserved on the clip.",
      "D": "The pattern is a technical artifact because a normal left ventricle looks circular in short axis."
    },
    "answer": "A",
    "explanation": "Diastolic flattening with a vigorous free wall favors volume stress while leaving the source open, which is the bounded reading. Septal geometry cannot establish a named disease such as chronic thromboembolic pulmonary hypertension. Preserved motion does not exclude a pressure contribution, because mixed patterns occur. A D-shaped septum in a confirmed short-axis plane is a real finding, not an artifact, unless the level or timing is shown to be wrong.",
    "id": 206
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "A learner reports a D-shaped LV and concludes pulmonary embolism in an unstable patient. What is the main flaw in this reasoning?",
    "options": {
      "A": "Septal flattening is a feature of chronic lung disease and does not occur in acute settings.",
      "B": "Septal flattening should be judged from the parasternal long axis rather than the short axis.",
      "C": "Septal flattening requires a small right atrium and a dilated left ventricle, neither of which was described.",
      "D": "Septal flattening shows altered loading, not its cause, and several conditions can produce it."
    },
    "answer": "D",
    "explanation": "Flattening appears in acute and chronic states, so limiting it to chronic lung disease is wrong. Septal shape is judged in a short-axis plane at a known level, not the long axis. A small right atrium is not required, since atrial enlargement often accompanies right-heart stress. The flaw is treating geometry as etiology: ventilation, infarction, remodeling, valve disease, and embolism can all alter septal loading.",
    "id": 207
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "TAPSE measures 2.1 cm. Free-wall inward motion is poor, the RV is enlarged, and the septum is flattened throughout the cycle. What is the best conclusion?",
    "options": {
      "A": "The RV is normal because the TAPSE value exceeds the reference limit.",
      "B": "Function is discordant, so report components separately and consider comprehensive assessment.",
      "C": "The TAPSE should be averaged with the visual signs, since a single mean score describes borderline RV function.",
      "D": "The poor free-wall motion is artifact because the annulus moved normally."
    },
    "answer": "B",
    "explanation": "One normal index cannot clear a chamber that is enlarged with poor wall motion and a flattened septum. Averaging an index with visual signs produces a synthetic result that matches no real finding. Dismissing the free wall as artifact ignores that annular excursion samples only longitudinal motion and can be preserved by translation or tethering. Reporting the discordance and seeking fuller assessment is the safer conclusion.",
    "id": 208
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "An anesthesiologist wants to calculate fractional area change. Which preparation gives the most reliable value?",
    "options": {
      "A": "A subcostal image with the outflow tract traced at end systole only.",
      "B": "An RV-focused apical view with complete borders traced in end diastole and systole.",
      "C": "A parasternal long-axis frame traced at whichever moment the image looks sharpest, regardless of cardiac cycle.",
      "D": "A short-axis LV view traced at the papillary muscle level during diastole."
    },
    "answer": "B",
    "explanation": "The outflow tract is excluded from this index, and a single-phase tracing cannot yield a change. A long-axis frame chosen for sharpness does not show the borders at both phases. A short-axis LV view is the plane for septal shape and does not display RV area. Complete borders at end diastole and end systole in an RV-focused apical view are what the calculation requires.",
    "id": 209
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "After a ventilator change, a patient develops hypoxemia and hypotension. The RV is enlarged with systolic septal flattening, and airway pressure is very high. Which approach is best?",
    "options": {
      "A": "Declare pulmonary embolism, because enlargement with flattening is diagnostic after intubation.",
      "B": "Defer action until a comprehensive echocardiogram can be scheduled the following day.",
      "C": "Treat the cardiac finding in isolation and set aside the lungs and ventilator.",
      "D": "Address ventilation, look for pneumothorax, escalate, and repeat matched views afterward."
    },
    "answer": "D",
    "explanation": "The pattern does not prove embolism, since high airway pressure and pneumothorax can produce the same picture. Waiting a day delays care in an unstable patient. Ignoring the lungs and ventilator discards the leading reversible cause. Correcting the load, checking for pneumothorax, escalating, and repeating the same planes tests whether the mechanism was reversible.",
    "id": 210
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "Which statement best describes the lateral tricuspid annular systolic velocity measured by tissue Doppler?",
    "options": {
      "A": "It samples longitudinal annular motion, requires Doppler, and is normal above 9.5 cm/s.",
      "B": "It measures radial free-wall thickening, can be obtained in B-mode alone, and is normal above 9.5 mm.",
      "C": "It times septal flattening and is considered normal when it exceeds 1.7 cm.",
      "D": "It replaces visual assessment because it does not depend on load or geometry."
    },
    "answer": "A",
    "explanation": "Radial thickening and B-mode acquisition describe something else, since this index is a Doppler velocity. The 1.7 cm figure belongs to TAPSE, and septal timing is a visual observation. No index is independent of loading and geometry, so none replaces integrated assessment. The keyed statement gives the correct component, requirement, and reference.",
    "id": 211
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "The RV looks about twice the LV size, but the patient is tachycardic and underfilled and the LV cavity is small. What should you do before calling the RV enlarged?",
    "options": {
      "A": "Accept the ratio, since a small LV does not affect the comparison.",
      "B": "Treat the small LV as proof of acute pressure stress and stop assessment.",
      "C": "Describe each chamber on its own and check the RV in other views.",
      "D": "Use the ratio to estimate pulmonary pressure and report that number."
    },
    "answer": "C",
    "explanation": "A small underfilled LV shrinks the denominator and exaggerates the ratio, so the comparison is affected. A small LV does not prove pressure stress. A ratio cannot yield a pulmonary pressure estimate from basic POCUS. Describing each chamber independently and confirming in other planes verifies the denominator and the RV size before any conclusion.",
    "id": 212
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "After cardiac surgery with an open pericardium, TAPSE is 1.2 cm, but free-wall inward motion and cavity area change look good. What is the best interpretation?",
    "options": {
      "A": "Severe global RV failure is confirmed by the low TAPSE value alone.",
      "B": "The low value is a measurement error caused by angle, so the study should be repeated without comment.",
      "C": "The low value reflects the postoperative state and rules out any RV problem.",
      "D": "Postoperative mechanics can lower annular excursion without a matching fall in global performance."
    },
    "answer": "D",
    "explanation": "A single low annular index cannot confirm global failure when wall motion and area change look good. Calling it an error without review skips the real mechanical explanation. Postoperative change does not rule out an RV problem either, so it must be reported with its context. The sound reading is that surgery, constraint, and pacing can uncouple annular motion from total performance, so the components are described separately.",
    "id": 213
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "A stable patient with chronic lung disease has a thick-walled RV and a dilated right atrium on a prior study. Hypotension now develops. What is the best approach?",
    "options": {
      "A": "Report chronic and acute concerns separately and search for new triggers against the baseline.",
      "B": "Attribute the finding to chronic disease and dismiss the new hypotension as a postural change in the baseline.",
      "C": "Call the process acute embolism because a chronic RV cannot become worse.",
      "D": "Repeat the scan after the patient has improved before documenting anything."
    },
    "answer": "A",
    "explanation": "Attributing a new fall in pressure to chronic remodeling misses acute-on-chronic stress. Naming embolism assumes a cause and wrongly claims a chronic RV cannot worsen. Waiting for improvement delays documentation and escalation. Keeping chronic features and acute concern distinct, comparing with baseline, and looking for ventilatory, embolic, ischemic, or surgical triggers is the sound approach.",
    "id": 214
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "During laparoscopy with pneumoperitoneum, hypotension develops and the IVC appears plethoric. How should the IVC finding be read?",
    "options": {
      "A": "As proof of volume overload from the dilated IVC that calls for urgent diuretic treatment now.",
      "B": "As a reliable sign of pulmonary embolism that overrides the heart views.",
      "C": "As pressure influenced, so compare with the pre-insufflation baseline and repeat after adjustment.",
      "D": "As unrelated to the pressure changes and therefore interpretable on its own."
    },
    "answer": "C",
    "explanation": "A plethoric IVC under pneumoperitoneum is not proof of volume overload and does not justify diuresis. It is not a specific sign of embolism and should not override the cardiac views. Abdominal and intrathoracic pressure influence the IVC, so it is not interpretable alone. Comparing with the baseline and repeating after pressure or position adjustment is the careful approach.",
    "id": 215
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 17,
    "question": "Which report statement best fits adequate RV-focused apical and short-axis views showing an enlarged RV, reduced free-wall motion, and systolic septal flattening?",
    "options": {
      "A": "Massive pulmonary embolism with acute cor pulmonale confirmed by ultrasound.",
      "B": "Right-heart pressure stress pattern in the recorded context; etiology not established by this study.",
      "C": "Normal right ventricle because the visual assessment was performed in two planes and the septum looked round.",
      "D": "Chronic pulmonary hypertension, with the right ventricle compensated and no concern."
    },
    "answer": "B",
    "explanation": "Naming massive embolism claims a cause that focused imaging cannot prove. Calling the RV normal contradicts the visible enlargement and reduced motion, and the number of planes does not change that. Declaring compensated chronic disease with no concern ignores the abnormal findings and the unproven chronicity. The keyed statement describes the pattern, ties it to context, and states that etiology is unresolved.",
    "id": 216
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "A dyspneic, hypotensive patient is breathing spontaneously. The subcostal IVC is small and narrows markedly with deep inspiratory effort. What is the best interpretation?",
    "options": {
      "A": "Confirms hypovolemia, so a fluid bolus should be ordered promptly without any further assessment of flow.",
      "B": "Indicates the IVC was measured too close to the right atrium, so the whole study is invalid.",
      "C": "Marked narrowing may reflect forceful effort, so it does not prove fluid need or response.",
      "D": "Shows high right-atrial pressure, so fluids should be withheld until diuresis is attempted."
    },
    "answer": "C",
    "explanation": "Calling the study proof of hypovolemia ignores that strong inspiratory effort alone can collapse the vessel. Blaming the sampling site invents a technical error that the scenario does not describe, and the finding is not automatically invalid. High right-atrial pressure would produce a large vessel with little variation, which is the opposite of the small, collapsing vein described here. The keyed interpretation keeps the observation tied to the respiratory driver and requires a measured flow response before any conclusion about fluid.",
    "id": 217
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "A patient receiving fully controlled ventilation has a large IVC with minimal variation. The RV is enlarged and the septum is flattened. Which statement is best supported?",
    "options": {
      "A": "Pattern fits high right-sided pressure, so assess RV and pericardium before considering fluid.",
      "B": "Pattern proves total-body fluid overload from the plethoric IVC, so diuresis is the appropriate next treatment step.",
      "C": "Pattern excludes preload responsiveness, so no flow test should be performed in this patient.",
      "D": "Pattern reflects normal volume, so the IVC can be ignored and the examination ended."
    },
    "answer": "A",
    "explanation": "A plethoric vessel with RV enlargement and septal flattening suggests high right-sided pressure, and the cause needs to be sorted out first. Claiming total-body overload confuses venous pressure with total fluid volume and could lead to harmful removal of fluid. Saying responsiveness is excluded is also wrong, because a reversible challenge can still raise flow in this setting. Treating the finding as normal volume ignores that the RV and septum are clearly abnormal.",
    "id": 218
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "During M-mode measurement the IVC slides laterally with each breath and leaves the cursor line. The calculated index is 60 percent. What is the best next step?",
    "options": {
      "A": "Report the 60 percent index as collapsibility and use it to guide fluid giving without reviewing the cine.",
      "B": "Slide the cursor along the vessel until a plausible number appears, then record it.",
      "C": "Increase probe pressure to hold the vessel steady beneath the fixed M-mode cursor.",
      "D": "Review the two-dimensional cine, reacquire in plane, or report the observation qualitatively only."
    },
    "answer": "D",
    "explanation": "Reporting the index would present a false extremum created by translation as a physiologic collapse. Choosing a cursor position to produce an expected number invalidates the method and ruins serial comparison. Pressing harder deforms the vessel and can manufacture a small, varying IVC. Returning to the cine, reacquiring a stable plane, or stating only the qualitative finding keeps the report honest.",
    "id": 219
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "Which expression is the commonly used distensibility index for controlled positive-pressure breathing?",
    "options": {
      "A": "IVCmax minus IVCmin divided by IVCmax, multiplied by 100.",
      "B": "IVCmax minus IVCmin divided by IVCmin, multiplied by 100.",
      "C": "IVCmin divided by IVCmax, multiplied by 100 with no subtraction step.",
      "D": "IVCmax divided by the aortic diameter, multiplied by 100 percent."
    },
    "answer": "B",
    "explanation": "Dividing by the maximum diameter gives the collapsibility index used in spontaneous breathing, and the two formulas have different reference diameters. A simple ratio of minimum to maximum is not a standard variation index. Comparing the IVC with the aorta is an identity check, not a respiratory variation formula. Distensibility divides the change by the minimum diameter.",
    "id": 220
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "After a passive leg raise, systolic pressure rises, but no stroke volume or flow measurement was obtained. What is the best conclusion?",
    "options": {
      "A": "Fluid responsiveness is confirmed because blood pressure is a validated flow endpoint.",
      "B": "Responsiveness is not established because pressure may reflect vascular tone instead of stroke volume.",
      "C": "Responsiveness is excluded because stroke volume was not measured at any point during the passive leg raise.",
      "D": "Fluid tolerance is confirmed because blood pressure rose without any lung findings checked."
    },
    "answer": "B",
    "explanation": "Blood pressure alone is not a validated flow endpoint, so it cannot confirm responsiveness. Lack of a measurement does not exclude responsiveness either, it only leaves the question unanswered. Tolerance is judged from lung, RV, and congestion findings, and a pressure rise says nothing about them. The correct statement is that the intended dynamic test was not valid without a measured flow outcome.",
    "id": 221
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "A patient's stroke volume increases after a passive leg raise, but new diffuse B-lines appear and the RV is dilated. What is the best approach?",
    "options": {
      "A": "Give repeated boluses, since a positive flow response equals durable clinical benefit.",
      "B": "Dismiss the response result entirely, since new B-lines in any lung zone invalidate any measured flow change.",
      "C": "Treat lung findings only, since responsiveness and tolerance describe the same question.",
      "D": "Weigh the response against tolerance and objective, set a stop rule, and consider escalation."
    },
    "answer": "D",
    "explanation": "Repeating boluses treats a positive test as a command and ignores the cost of congestion. B-lines do not invalidate a measured flow change, they speak to tolerance. Responsiveness and tolerance are different questions, so addressing only the lungs misses the flow result. The balanced approach sets a harm stop rule and escalates to comprehensive assessment when the benefit and cost remain uncertain.",
    "id": 222
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "Which description matches the formal method for estimating right-atrial pressure from the IVC?",
    "options": {
      "A": "End expiration, 0.5 to 3.0 cm from the atrium, distal to the hepatic veins.",
      "B": "End inspiration, at the hepatic-vein junction, where the vessel funnels into the atrium.",
      "C": "Peak inspiration, well below the liver and hepatic veins, at the level of the renal veins.",
      "D": "Any phase, wherever the vessel looks largest, adjusted to give the expected diameter."
    },
    "answer": "A",
    "explanation": "Measuring at the hepatic-vein junction or in the funnel near the atrium gives distorted geometry because the walls are not parallel there. Sampling at the renal veins is far from the defined site and is not part of the method. Choosing the largest-looking location to reach an expected number is exactly the site selection error that invalidates serial comparison. The defined method uses end expiration at a fixed distance from the atrium.",
    "id": 223
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "After induction a patient is hypotensive under controlled ventilation. The IVC is large, the RV and LV look unremarkable, and there is no bleeding. What is the best statement?",
    "options": {
      "A": "Large IVC excludes a preload problem, so vasodilation need not be considered as a cause of the hypotension.",
      "B": "Large IVC proves fluid overload, so give a diuretic and stop all vasoactive support.",
      "C": "Pattern may fit vasodilation, but the IVC does not show adequate preload, so reassess after treatment.",
      "D": "Large IVC confirms hemorrhage, so start massive transfusion before any other assessment."
    },
    "answer": "C",
    "explanation": "A large vessel under positive pressure does not exclude a preload problem, so closing the question early is premature. Calling it fluid overload and stopping support could worsen hypotension. Hemorrhage is not supported when no bleeding is evident and the cardiac views are otherwise reassuring. The keyed approach treats the likely mechanism in a monitored way and repeats matched assessment.",
    "id": 224
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "A patient with active bleeding and poor perfusion has an IVC that is not small and shows little variation. What is the best response?",
    "options": {
      "A": "Hemorrhage is excluded, because a noncollapsed IVC reliably indicates normal circulating volume in ventilated patients.",
      "B": "The IVC should be remeasured several times until it collapses, then fluids should be withheld.",
      "C": "Direct evidence of bleeding and poor perfusion outweighs venous appearance, so control the source.",
      "D": "Positive pressure makes the IVC measurement valid, so it should guide the resuscitation volume."
    },
    "answer": "C",
    "explanation": "A noncollapsed vessel can persist from positive pressure or high right-sided pressure while effective volume falls, so it does not exclude hemorrhage. Repeating the measurement until it collapses is hunting for an expected number. Positive pressure actually limits how well the IVC reflects volume, so it cannot make the index a guide for resuscitation. The clinical evidence of bleeding takes priority.",
    "id": 225
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "A repeat examination after a PEEP increase shows a larger IVC with less variation. What is the best interpretation?",
    "options": {
      "A": "Respiratory pressure conditions changed, so the difference is not a pure volume trend.",
      "B": "Larger diameter proves intravascular volume improved after the ventilator change.",
      "C": "Smaller variation proves the patient is no longer preload responsive after the change.",
      "D": "The two examinations are directly comparable because the same operator and probe were used."
    },
    "answer": "A",
    "explanation": "Claiming improved volume attributes a pressure effect to a volume change. Loss of variation does not prove a loss of responsiveness, which needs a measured flow endpoint. Using the same operator and probe does not matter when the respiratory pressure environment differs. The change in ventilator settings alters pleural pressure, venous return, and RV afterload, so the appearance is not a clean trend.",
    "id": 226
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "Following a tubular anechoic structure near the liver, which finding best confirms that it is the IVC rather than a hepatic vein or the aorta?",
    "options": {
      "A": "It pulsates strongly with thick echogenic walls, lies deeper than the liver, and is followed to the aorta.",
      "B": "It is followed away from the atrium and varies with respiration only.",
      "C": "It appears tubular and anechoic in a narrow crop beside the liver.",
      "D": "It can be followed into the right atrium, with hepatic veins joining near the junction."
    },
    "answer": "D",
    "explanation": "Thick echogenic walls with strong pulsation and a deeper position describe the aorta. A vessel followed away from the atrium may be a hepatic vein, and respiratory variation alone does not separate the two. A tubular anechoic look in a narrow crop is shared by several vessels and does not establish identity. Continuity into the right atrium with hepatic veins joining nearby is the confirming course.",
    "id": 227
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 18,
    "question": "A colleague cites the 2025 pooled shock analysis (sensitivity 0.82, specificity 0.82) to justify one universal IVC cutoff. What is the best response?",
    "options": {
      "A": "Agree, since pooled sensitivity and specificity define one cutoff for every ventilatory mode, patient, and probe position.",
      "B": "Disagree, since heterogeneity was substantial and thresholds, ventilation, and methods differed across studies.",
      "C": "Agree, since an AUC of 0.89 makes the IVC a definitive test of fluid need.",
      "D": "Disagree, since pooled values prove the IVC has no value in any patient."
    },
    "answer": "B",
    "explanation": "Pooled sensitivity and specificity do not define a single cutoff, because the included studies used different ones. An AUC of 0.89 is useful but not definitive, especially with this much heterogeneity. Saying the IVC has no value overstates the opposite way, since it can contribute evidence in a validated setting. The best response notes the heterogeneity and the differing methods.",
    "id": 228
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "During a parasternal long-axis view, an anechoic band lies posterior to the descending thoracic aorta, extending behind the left atrium. The heart appears unremarkable. What is the best interpretation?",
    "options": {
      "A": "Pericardial effusion, because any dark space beside the left atrium lies within the pericardium",
      "B": "Epicardial fat, because low gain can make fatty tissue appear dark behind the heart",
      "C": "Pleural fluid, because it lies posterior to the aorta rather than anterior to it",
      "D": "Loculated postoperative clot, because posterior collections after surgery appear anechoic and compress the atrium"
    },
    "answer": "C",
    "explanation": "Pericardial fluid stays anterior to the descending aorta because the pericardial reflection separates heart from aorta, so a space behind the aorta is not pericardial. Epicardial fat is typically anterior and textured, and does not extend behind the aorta. Postoperative clot is echogenic and regional, and nothing in this stem suggests surgery or atrial compression.",
    "id": 229
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "An unstable patient has a circumferential effusion in the apical window. The right ventricular free wall indents briefly in one still frame. What should the operator do next?",
    "options": {
      "A": "Report tamponade at once, because any indentation of the free wall confirms impaired right-sided filling in this patient",
      "B": "Review several cycles with a timing reference to see whether the indentation is reproducible in diastole",
      "C": "Reduce the gain until the pericardial boundary disappears and the wall motion looks clearer",
      "D": "Measure the separation at end systole and use that size alone to decide on drainage"
    },
    "answer": "B",
    "explanation": "Timing must be established from several beats with an ECG or valve landmarks, because a single frame cannot show phase or duration. Declaring tamponade from one indentation ignores mimics such as translation and off-axis imaging. Lowering gain until the boundary vanishes risks erasing fibrin or clot. Size is an anatomic descriptor and does not decide drainage.",
    "id": 230
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "A patient with severe pulmonary hypertension and known RV hypertrophy becomes hypotensive after a procedure. Echo shows a new moderate pericardial collection with no right-sided collapse. What is the most appropriate conclusion?",
    "options": {
      "A": "Tamponade is excluded, so the search should move to other causes of shock",
      "B": "The collection is too small to explain the clinical decline, so no escalation or repeat imaging is needed",
      "C": "Repeat the same single window in thirty minutes before involving anyone else",
      "D": "Absent collapse is less reassuring with high right-sided pressure, so urgent expert assessment is warranted"
    },
    "answer": "D",
    "explanation": "High right-sided pressure can prevent visible collapse despite important pericardial pressure, so a missing sign does not exclude the diagnosis. Size alone does not predict hemodynamic effect, especially for a new collection. Repeating one window without escalation delays care when instability and a credible collection coexist.",
    "id": 231
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "When right ventricular free-wall collapse is a sign of tamponade, when in the cardiac cycle does it occur?",
    "options": {
      "A": "Early diastole, after the tricuspid valve opens and right ventricular pressure is lowest",
      "B": "Late diastole, just before the tricuspid valve closes at the start of systole",
      "C": "Mid ventricular systole, when the right ventricle generates its highest pressure",
      "D": "Isovolumic contraction, immediately after the pulmonary valve opens in early systole of the next beat"
    },
    "answer": "A",
    "explanation": "Collapse occurs when intracavitary pressure falls below pericardial pressure, which happens in early diastole. Persistence later in diastole suggests a stronger effect but is not the defining phase. During systole the right ventricle is pressurized and the wall is held out. Isovolumic contraction is also a high-pressure phase.",
    "id": 232
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "An anesthesiologist sees an anterior dark stripe in one subcostal image of a stable patient. It looks granular, shifts with gain changes, and is absent in the apical view. What is the best action?",
    "options": {
      "A": "Call a large pericardial effusion and plan drainage on the basis of the stripe",
      "B": "Document that no pericardial fluid exists because the apical window showed nothing, and stop the pericardial assessment",
      "C": "Lower gain further until the stripe becomes uniformly black and measure it",
      "D": "Label it indeterminate, consider epicardial fat, and obtain another plane to localize it"
    },
    "answer": "D",
    "explanation": "A single-plane stripe that changes with gain and is not reproduced fits epicardial fat or artifact, so it must be localized before naming fluid. Planning drainage from it is unsafe. One negative window does not clear a space that may be regional. Deliberately lowering gain to force a black appearance can make fat or tissue look like fluid.",
    "id": 233
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "A mechanically ventilated patient has a plethoric IVC and a moderate effusion with no visible chamber collapse. Blood pressure is acceptable. Which statement is most accurate?",
    "options": {
      "A": "The plethoric IVC proves tamponade, and the effusion should be drained immediately without further imaging or review",
      "B": "The venous finding is nonspecific, so ventilation, RV function, and valve disease should also be considered",
      "C": "Ventilation explains the IVC, so the finding can be ignored in this patient",
      "D": "Positive pressure makes right-sided findings reliable, so normal wall motion excludes tamponade"
    },
    "answer": "B",
    "explanation": "A plethoric IVC is sensitive but nonspecific, since RV failure, severe tricuspid regurgitation, ventilation, and abdominal pressure also produce it. Dismissing it entirely loses useful information about right-sided pressure. Positive pressure changes the expected physiology and makes spontaneous-breathing rules unreliable, so it does not make right-sided signs more dependable.",
    "id": 234
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "Two hours after cardiac surgery, a patient has low output and rising vasopressor needs. A parasternal view shows a small anterior echo-free stripe and no right-sided collapse. What is the best next step?",
    "options": {
      "A": "Accept the small stripe as incidental and look only for vasodilation",
      "B": "Search other windows for loculated or echogenic posterior collections and escalate if the region stays unseen",
      "C": "Wait for a repeat scan in the morning so the baseline can be compared with tonight's images",
      "D": "Reassure the team that tamponade is excluded because right-sided collapse is absent, and resume other care now"
    },
    "answer": "B",
    "explanation": "After surgery, collections are often regional and echogenic, and a posterior pocket can compress the left atrium without right-sided collapse. Discounting the stripe or waiting until morning delays recognition of a time-critical problem. Absence of one classic sign does not exclude localized postoperative tamponade.",
    "id": 235
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "A stable patient has a large chronic circumferential effusion with preserved pressure and perfusion, and no timed chamber collapse. Which plan is best?",
    "options": {
      "A": "Declare the collection benign and discharge the patient from further evaluation",
      "B": "Drain the effusion urgently, because size above a threshold requires drainage",
      "C": "Repeat brief pocket scans every hour at the bedside in place of the specialist pathway, and escalate only if worse",
      "D": "Document the physiology and time, arrange expert evaluation, and define triggers for repeat imaging"
    },
    "answer": "D",
    "explanation": "Stability does not make the finding trivial, and the conclusion is time stamped. Drainage is not automatic from size, because slow accumulation may allow large volumes before pressure becomes critical. Serial focused scans cannot establish cause, full distribution, or the safest approach, so they do not replace the specialist pathway.",
    "id": 236
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "An operator wants to label right atrial wall motion as a collapse sign. Which observation best supports it?",
    "options": {
      "A": "Reproducible inward motion over late diastole into early systole, occupying a meaningful part of the cycle and confirmed in a second view",
      "B": "Prominent atrial contraction moving the wall inward in a single oblique image without any timing reference",
      "C": "Probe-induced indentation visible while the transducer is being repositioned",
      "D": "Brief infolding seen in one uncertain plane, with no ECG reference available"
    },
    "answer": "A",
    "explanation": "Atrial contraction, probe motion, and oblique walls are recognized mimics. A brief isolated infolding in one uncertain plane should not stand alone as a diagnosis. The sign gains meaning when it is timed, sustained, reproducible across beats, and confirmed in another view, and it still contributes to a pattern rather than acting as a binary switch.",
    "id": 237
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "Which statement about the reported sensitivity and specificity of right-atrial and RV diastolic collapse is most accurate?",
    "options": {
      "A": "Both signs perform consistently, so one positive sign is enough to diagnose tamponade",
      "B": "RV diastolic collapse has lower specificity than right-atrial collapse across all studies",
      "C": "Sensitivity for both signs reaches a fixed ceiling of eighty percent in practice",
      "D": "Wide published ranges mean no single sign diagnoses or excludes tamponade"
    },
    "answer": "D",
    "explanation": "The ranges for right-atrial collapse (sensitivity 50% to 100%, specificity 33% to 100%) and RV diastolic collapse (sensitivity 48% to 100%, specificity 72% to 100%) are wide because of population, threshold, timing, and method differences. The RV sign has the higher lower bound for specificity, not the lower. Both signs reach 100% at the upper end, so there is no fixed eighty percent ceiling.",
    "id": 238
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "During a procedure, a patient becomes abruptly hypotensive. The first cardiac window shows no fluid, but the timeline suggests pericardial injury. What is the most appropriate response?",
    "options": {
      "A": "Conclude that tamponade is absent and stop imaging to continue resuscitation, since the first window showed no collapse",
      "B": "Delay escalation until a complete four-view examination can be recorded",
      "C": "Change windows and repeat while escalating urgently, because early blood may be small or loculated",
      "D": "Wait for laboratory results and a formal consult note before involving the surgical team"
    },
    "answer": "C",
    "explanation": "Very early blood can be small, loculated, or hard to distinguish from tissue, so one negative window is not exclusion. Waiting for a full examination or laboratory results delays definitive care when timing and decline are concerning. Documentation and completeness must not hold up the procedural or surgical response.",
    "id": 239
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 19,
    "question": "A reviewer wants a handoff statement for a patient with a pericardial collection. Which wording best preserves the limits of the study?",
    "options": {
      "A": "\"No tamponade,\" because no right-sided collapse was seen in the recorded views",
      "B": "\"Effusion with tamponade,\" because the collection was visible in the apical view and the patient is hypotensive",
      "C": "\"Small effusion, no concern,\" because the separation measured under one centimeter in a single plane",
      "D": "\"Circumferential fluid with timed right-sided motion in this ventilation state; subcostal view not obtained\""
    },
    "answer": "D",
    "explanation": "A handoff should carry the physiology, conditions, and views missing. Stating \"no tamponade\" or \"tamponade\" without supporting timing and context loses the information that determines urgency. Size alone does not define concern, and a small separation can still be important when it is constrained or loculated.",
    "id": 240
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "A 38-year-old becomes hypotensive soon after induction. Views show a small, vigorous LV, normal RV, no pericardial fluid, bilateral anterior sliding, and no diffuse B-lines. What does this support?",
    "options": {
      "A": "The study establishes fluid responsiveness from the small LV cavity, so a large crystalloid bolus should follow immediately.",
      "B": "The study confirms pure vasodilation, so vasopressor alone is the complete and sufficient treatment here.",
      "C": "Reduced filling or vasodilation is supported, not chosen between; intervene with monitoring and repeat the view.",
      "D": "The study excludes bleeding, because the lungs are clear and the RV is of normal size."
    },
    "answer": "C",
    "explanation": "The keyed statement reports the pattern without naming one mechanism and ties treatment to a repeat of the same view. A small vigorous LV does not establish fluid responsiveness, so an immediate large bolus is premature. It also cannot confirm pure vasodilation, because reduced filling gives the same picture. Clear lungs and a normal RV say nothing about occult bleeding, so bleeding is not excluded.",
    "id": 241
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "After a vasopressor increase, arterial pressure reaches target, but the patient remains mottled with low urine output. What is the best next step?",
    "options": {
      "A": "Repeat the focused study for flow and congestion, and broaden monitoring.",
      "B": "Declare the shock resolved, since the pressure goal has been met and the monitor looks acceptable.",
      "C": "Stop scanning, because vasopressor loading changes make every later image impossible to interpret reliably.",
      "D": "Raise the vasopressor dose again until skin perfusion improves, without further imaging or flow assessment."
    },
    "answer": "A",
    "explanation": "Reassessing flow and congestion while broadening monitoring addresses the gap between pressure and perfusion. Calling shock resolved ignores the persistent mottling and low urine output. Loading changes make comparison harder but do not make images uninterpretable, so stopping is unjustified. Escalating the same drug without a new endpoint repeats therapy without evidence that it is working.",
    "id": 242
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "Immediately after intubation, a patient develops hypoxemia with rising airway pressure and hypotension. Which approach best fits a threat-first scan?",
    "options": {
      "A": "Complete a full four-domain protocol, beginning with the IVC and then the gastric antrum.",
      "B": "Measure the LV ejection fraction carefully from the apical four-chamber view before any other step.",
      "C": "Wait for the airway pressure to settle, then image the heart once the ventilator is stable.",
      "D": "Check circuit and tube depth while scanning bilateral sliding and the heart."
    },
    "answer": "D",
    "explanation": "Checking the circuit and tube depth while scanning sliding and the heart targets the most dangerous reversible causes first. A full ritual protocol and a careful ejection fraction measurement delay action on an obvious threat. Waiting for pressures to settle leaves a possible pneumothorax, mainstem placement, or RV stress untreated.",
    "id": 243
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "A hypotensive patient shows an enlarged RV with systolic septal flattening and clear anterior lungs. How should this be reported?",
    "options": {
      "A": "Pulmonary embolism is confirmed by septal flattening, so anticoagulation should begin without any further testing at all.",
      "B": "Right-heart pressure stress raising concern for pulmonary vascular obstruction, cause still undetermined.",
      "C": "Primary hypovolemia is likely, because the septum is flattened and the lungs show no congestion.",
      "D": "A chronic finding that can be set aside, since RV size does not change management."
    },
    "answer": "B",
    "explanation": "The pattern is right-heart pressure stress, which raises concern for obstruction but names no etiology. Embolism is only one cause among ventilation, hypoxemia, pneumothorax, chronic pulmonary vascular disease, and RV infarction. Septal flattening with an enlarged RV does not indicate volume depletion, and an acute RV stress pattern cannot simply be dismissed as chronic.",
    "id": 244
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "After a fluid bolus, the LV looks less underfilled and VTI rises, but bilateral B-lines multiply and oxygenation worsens. What is the best interpretation?",
    "options": {
      "A": "The bolus succeeded fully, so a second bolus should follow at once to consolidate the gain.",
      "B": "Pressure is the only meaningful endpoint, so the lung findings can be disregarded until later.",
      "C": "Fluid caused the congestion directly, which proves the patient had no preload deficit at the start.",
      "D": "Tolerance has narrowed; reassess lungs, RV, and venous congestion before more fluid."
    },
    "answer": "D",
    "explanation": "Flow improved at a cost, so the safe margin for further volume is shrinking and the next step is a broader reassessment. Treating the bolus as a clear success ignores the oxygenation decline. Lung findings are part of the treatment cost, not noise. Worsening congestion does not prove there was no initial preload deficit, because responsiveness and tolerance are separate questions.",
    "id": 245
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "A patient with pulmonary hypertension has a pericardial effusion without right-sided chamber collapse, and perfusion is worsening. What is the correct reading?",
    "options": {
      "A": "Absent collapse excludes tamponade, so the effusion can be observed without any further evaluation today.",
      "B": "Tamponade is impossible unless the LV also shows collapse in diastole on the same view.",
      "C": "Fluid volume alone decides the diagnosis, so a small effusion cannot be causing shock here.",
      "D": "High right pressure can mask collapse; look for change and reduced LV filling, and escalate."
    },
    "answer": "D",
    "explanation": "High right-sided pressure can prevent classic collapse, so the effusion must be judged by change from baseline, LV filling, and the clinical trajectory, with prompt escalation. Absent collapse is not reassurance in this setting. Requiring LV collapse sets a standard that is not the rule. Effusion size does not decide the diagnosis, since rate of accumulation and regional compression also matter.",
    "id": 246
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "A patient in shock has reduced global LV motion and diffuse bilateral B-lines. Which statement is most appropriate?",
    "options": {
      "A": "Concern for LV pump failure with congestion, though chronic disease or permeability injury can mimic it.",
      "B": "The pattern proves cardiogenic pulmonary edema, so treatment can proceed from the image alone without more data.",
      "C": "The B-lines show the lungs are the primary problem, so the heart findings are merely incidental here.",
      "D": "The pattern excludes hemorrhage and vasodilation, because pump failure explains the whole presentation by itself."
    },
    "answer": "A",
    "explanation": "The keyed statement raises concern while acknowledging mimics and calls for ECG, history, valves, and prior imaging. B-lines describe an interstitial syndrome, not its cause, so the pattern does not prove cardiogenic edema. The cardiac and lung findings modify each other and neither is incidental. Mixed shock is common, so pump failure does not exclude other mechanisms.",
    "id": 247
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "In a prone patient with sudden hypotension, only a partial transthoracic image is obtained and it looks normal. What is the best action?",
    "options": {
      "A": "Report a normal heart and attribute the hypotension to anesthetic depth alone, without further imaging or monitoring.",
      "B": "Record the image as adequate and repeat it every few minutes in the same position.",
      "C": "Document the limit and use other windows and monitoring; reposition or escalate if the stakes remain high.",
      "D": "Stop all imaging, because the prone position makes any ultrasound finding unusable for decision making."
    },
    "answer": "C",
    "explanation": "A partial image cannot establish a normal heart, so the limitation is documented and other windows, monitoring, repositioning, or advanced imaging are used. Reporting a normal heart from one partial view expands the conclusion beyond the evidence. Repeating an inadequate view in the same position adds little. Position constrains the study but does not make every finding unusable.",
    "id": 248
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "Which serial note most clearly separates observed change from inferred mechanism?",
    "options": {
      "A": "Volume status improved after the leg raise, and the patient is fluid responsive now.",
      "B": "The patient responded to fluid, so the shock was hypovolemic and is now resolved.",
      "C": "The heart looks better after treatment, so the earlier problem was cardiogenic and has resolved.",
      "D": "LV cavity size and VTI rose after passive leg raise, rhythm unchanged."
    },
    "answer": "D",
    "explanation": "The keyed note states what was measured, the maneuver, and the conditions, without claiming a mechanism. The other notes jump from an image or a response to a named category such as hypovolemic or cardiogenic, or to a settled conclusion, without recording the method or the conditions under which the comparison was made.",
    "id": 249
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "During surgery there is clear bleeding, the LV is not small, and the IVC is plethoric under positive-pressure ventilation. How should this be handled?",
    "options": {
      "A": "Rely on the plethoric IVC and withhold volume, since the venous image shows adequate filling.",
      "B": "Delay source control until a repeat scan shows a small, vigorous LV.",
      "C": "Continue source control and resuscitation; a normal-looking focused study does not exclude early hemorrhage.",
      "D": "Treat the case as RV failure and restrict fluids, because a ventilated full IVC always indicates right-heart disease."
    },
    "answer": "C",
    "explanation": "Direct evidence of bleeding and failed perfusion outweigh an apparently full venous image, and early or ventilated hemorrhage may not produce the expected pattern. Withholding volume on the IVC alone overrides the clinical evidence. Waiting for a small LV delays source control. A plethoric IVC under ventilation can have several causes, so it does not establish RV failure.",
    "id": 250
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "A patient shows an enlarged, dysfunctional RV with septal flattening and a small LV. How should the small LV be interpreted?",
    "options": {
      "A": "It may reflect impaired left filling from RV pressure load, so fluid could worsen RV dilation.",
      "B": "It indicates primary volume depletion, so a large fluid bolus is the logical next treatment now.",
      "C": "It shows the LV is the failing chamber, so inotropy should be chosen before any other step.",
      "D": "It is an artifact of foreshortening and should be disregarded whenever the RV is also abnormal."
    },
    "answer": "A",
    "explanation": "The small LV can result from the RV pressure load limiting left-sided filling, and more volume may raise flow briefly while worsening RV dilation. Primary depletion is not the only explanation for a small cavity. A small LV does not show LV failure. Foreshortening is a possible pitfall, but it should be checked with another view rather than assumed.",
    "id": 251
  },
  {
    "domain": "cardiac_ultrasound",
    "chapter": 20,
    "question": "An initial scan is nondiagnostic, with no reliable cardiac window and only part of the lung survey completed. What should the team do?",
    "options": {
      "A": "Treat the result as normal and stop resuscitation, since no abnormality was seen on the scan.",
      "B": "Continue resuscitation, document missing territories, and escalate to TEE, comprehensive imaging, or surgical review.",
      "C": "Repeat the same poor view until it improves, because escalation should wait for a clear image.",
      "D": "Choose the single most likely shock type and treat it, since a definite working label beats documented uncertainty."
    },
    "answer": "B",
    "explanation": "A nondiagnostic scan is a result: resuscitation continues from clinical evidence, the missing territories are recorded, and escalation follows the threat. Inferring normality from missing findings is unsafe. Repeating a low-yield view wastes time. Assigning one shock label without support forces a probability into a diagnosis.",
    "id": 252
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "You plan to mark the cricothyroid membrane before induction in a patient with a short neck. You see thyroid cartilage above and cricoid below in a transverse sweep. What is the next step?",
    "options": {
      "A": "Mark the skin now, because the transverse view already proves the interval between the two cartilages there.",
      "B": "Confirm the interval in the sagittal midline, then mark with the neck in the intended position.",
      "C": "Increase gain until the membrane looks continuous across the field, then mark the skin over the brightest line seen.",
      "D": "Switch to a curvilinear probe at greater depth so the entire laryngeal lumen can then be seen clearly."
    },
    "answer": "B",
    "explanation": "Marking after one plane skips the second-plane check that catches sequence errors. Raising gain blooms borders and creates false continuity rather than proof. A curvilinear probe at depth loses near-field detail and still cannot show the lumen behind air. Confirming in the sagittal midline in the final position tests the landmark chain in the way the procedure requires.",
    "id": 253
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "A transverse image shows a bright superficial arc with clean posterior shadow in the midline of the upper neck. The operator names it the hyoid. Which action best supports that label?",
    "options": {
      "A": "Sweep cranially and caudally to relate the arc to the tongue and thyrohyoid region.",
      "B": "Accept the label immediately, because clean posterior shadowing is specific to the hyoid bone in the midline.",
      "C": "Lower the frequency until the shadow disappears and the interior of the bone becomes visible to the operator.",
      "D": "Press harder to flatten the arc, which separates bone from calcified cartilage reliably in most necks."
    },
    "answer": "A",
    "explanation": "Shadow shows only a high-impedance interface; the mandible and calcified cartilage can mimic it, so shadow alone is not specific. Lowering frequency does not let ultrasound see inside bone. Pressing harder deforms soft tissue and can shift landmarks without telling bone from cartilage. A connected sweep through neighboring structures establishes the level.",
    "id": 254
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "A learner describes the \"tracheal lumen\" behind the bright anterior interface and the repeated horizontal lines beneath it as the posterior tracheal wall. How should you correct this?",
    "options": {
      "A": "Explain that the lines are reverberation deep to the air interface, not a posterior wall.",
      "B": "Agree with the learner, because a second echo line in this location marks the back of the trachea.",
      "C": "Suggest that the lines are a foreign body lodged against the anterior tracheal wall and call for removal.",
      "D": "Recommend raising the gain so that the true posterior wall separates cleanly from the artifact beneath it."
    },
    "answer": "A",
    "explanation": "Repeated lines below an air interface are artifact, so calling them a wall misreads the physics. Calling the lines a foreign body is the error of mistaking reverberation for pathology. Higher gain adds brightness without making air transmit sound. The valid claim is limited to the visible anterior boundary.",
    "id": 255
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "In a patient with obesity, the cricoid and rings are not clearly seen with a high-frequency linear probe at shallow depth. What is the most reasonable adjustment?",
    "options": {
      "A": "Keep the same preset and press harder on the neck until the airway lies closer to the probe.",
      "B": "Use a lower-frequency probe and wider image first, then raise frequency if the target allows.",
      "C": "Stop all scanning and report that the airway shows no abnormal anatomy, since the target was not seen.",
      "D": "Increase depth to the maximum setting, since a larger field automatically improves air-interface detail at every level."
    },
    "answer": "B",
    "explanation": "Heavy pressure deforms veins and may shift the airway, and the same preset still fails to reach the target. Calling an unseen airway normal confuses nonvisualization with normal anatomy. Maximum depth shrinks the target and does not overcome air reflection. A lower-frequency or wider start gives context, and frequency can then be raised.",
    "id": 256
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "A posterolateral structure beside the trachea appears and changes during a swallow. What may you conclude?",
    "options": {
      "A": "It is the esophagus at that level and moment, though position varies between patients.",
      "B": "The esophagus always lies left of the trachea in every patient, so tube position is now confirmed.",
      "C": "The structure must be thyroid tissue, since the esophagus cannot move with swallowing in the neck at all.",
      "D": "Gastric tube placement is confirmed, because swallowing proves the lumen contains the tube at that level."
    },
    "answer": "A",
    "explanation": "Left posterolateral is common but not universal, so a fixed rule overreaches. Thyroid tissue does not behave as described and the esophagus does move with swallowing, so that reasoning is reversed. Motion with a swallow identifies the structure but does not prove tube location, which needs a proper dynamic or post-placement study.",
    "id": 257
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "The airway appears shifted to one side on a transverse image after the patient's head was rotated. What should you do first?",
    "options": {
      "A": "Record tracheal deviation due to a mass at that level and notify the surgeon of the finding.",
      "B": "Document goiter as the likely cause and plan the front-of-neck approach through that side of the neck.",
      "C": "Recenter the probe perpendicular to the skin, then reassess in the intended airway position.",
      "D": "Apply heavier probe pressure to push the trachea back toward the sternal midline before measuring anything."
    },
    "answer": "C",
    "explanation": "Naming a mass or goiter assigns an etiology that focused ultrasound cannot support. Pressing on the neck distorts anatomy and can hide true deviation while risking the airway. Rotation, an off-center probe, and asymmetric pressure all make a midline trachea look shifted, so the first impression may be geometric and must be rechecked.",
    "id": 258
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "A patient with stridor has a centered external laryngeal framework and visible cervical trachea on ultrasound. Which interpretation is appropriate?",
    "options": {
      "A": "The airway is patent from glottis to carina, so direct evaluation can safely be deferred for now.",
      "B": "Subglottic obstruction is excluded, since the tracheal rings appear regular in the long axis view.",
      "C": "External anatomy was mapped, but intraluminal obstruction is not excluded by this study.",
      "D": "Vocal-fold function is normal, because the thyroid cartilage appears symmetric in the transverse view alone."
    },
    "answer": "C",
    "explanation": "Ultrasound shows the anterior interface and external framework, not airway caliber throughout its course. Regular rings do not rule out subglottic narrowing. A symmetric cartilage image says nothing about fold motion, which needs a cine clip and a suitable window. Oxygenation, direct airway assessment, and endoscopy remain the priorities.",
    "id": 259
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "A published measurement of soft-tissue thickness at the anterior neck is offered as a cutoff to predict difficult laryngoscopy. Which response is most appropriate?",
    "options": {
      "A": "Adopt the cutoff, because pooled studies agree on one measurement site, one position, and one threshold value.",
      "B": "Use the cutoff alone and skip the standard airway assessment in order to save time before induction.",
      "C": "Ignore ultrasound measurements entirely since they never add any anatomic information to a bedside airway plan.",
      "D": "Combine any validated measurement with the standard assessment and avoid a universal cutoff."
    },
    "answer": "D",
    "explanation": "Studies differ in site, position, population, and outcome, so no single agreed threshold exists. Using a number alone replaces a complete assessment, which ultrasound is meant to add to. Dismissing measurements entirely overstates the problem, because the data can add anatomic information when used within a full assessment.",
    "id": 260
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "After you mark the cricothyroid membrane with the neck neutral, the patient is placed with a shoulder roll and extension for induction. What is the best practice?",
    "options": {
      "A": "Rely on the original mark, because skin landmarks stay fixed over the deep structures after repositioning.",
      "B": "Add a second mark beside the first and choose between the two marks at the time of need.",
      "C": "Move the mark by the distance the head was raised, estimated by eye alone at the bedside.",
      "D": "Rescan in the final position and recheck the landmark chain before relying on the mark."
    },
    "answer": "D",
    "explanation": "Position change alters the relationship of skin and deep landmarks, so an old mark can be wrong. Competing marks leave an unclear record and invite error. Estimating a shift by eye replaces a measurement with a guess. Rescanning in the final position produces a valid, time-stamped map.",
    "id": 261
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "An operator wants to report that vocal folds move symmetrically. Which documentation best supports the statement?",
    "options": {
      "A": "A single still frame of the thyroid cartilage taken during quiet breathing with the neck neutral.",
      "B": "A cine clip with the maneuver stated and a fixed landmark kept in the image.",
      "C": "A description of normal motion inferred from the patient's voice quality when speaking at the bedside.",
      "D": "A longitudinal image of the cricoid showing clean shadows behind the cartilage and regular rings below."
    },
    "answer": "B",
    "explanation": "A still frame cannot show motion. Voice quality is clinical information, not an ultrasound observation of the folds. A longitudinal cricoid image shows level, not fold movement. A clip with a named maneuver and a fixed landmark lets the reader tell true motion from probe movement.",
    "id": 262
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "A neck is swollen after surgery and airway symptoms are worsening. Ultrasound shows asymmetric soft tissue. How should the scan be used?",
    "options": {
      "A": "Use it only if it does not delay airway control, and escalate urgently on any distortion.",
      "B": "Complete every level and the full vascular map before preparing any airway equipment for the team.",
      "C": "Define the extent and cause of the collection from the asymmetric echoes seen, and then plan.",
      "D": "Reassure the team that the airway is safe because the tracheal rings remain visible on the scan."
    },
    "answer": "A",
    "explanation": "Finishing the whole map first delays rescue when the airway is deteriorating. Basic ultrasound cannot reliably define the extent or cause of a hematoma or deep collection. Visible rings do not exclude progressive obstruction, so reassurance would be false. The study can show distortion, which should trigger escalation, not delay control.",
    "id": 263
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 21,
    "question": "You must choose a probe for a mass at the tongue base and a separate target at the cricothyroid membrane. Which pairing fits?",
    "options": {
      "A": "Curvilinear at about 3 to 10 MHz for the tongue base, linear for the membrane.",
      "B": "Linear at about 5 to 15 MHz for the tongue base, and curvilinear for the cricothyroid membrane.",
      "C": "Linear for both targets, since a lower frequency never helps at any airway depth or neck size.",
      "D": "Curvilinear for both targets, because a wide footprint always improves superficial detail at the cartilage."
    },
    "answer": "A",
    "explanation": "The deep tongue base needs the penetration and footprint of a lower-frequency curvilinear probe, while the superficial membrane benefits from near-field linear resolution. Reversing the pairing puts each target on the wrong probe. Using one probe for both ignores that a lower frequency can be needed for depth, and a curvilinear probe gives less near-field detail.",
    "id": 264
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "Before induction in a patient with a short, thick neck, you see a shield-shaped cartilage on a transverse view. What is the best next step in building the map?",
    "options": {
      "A": "Mark the skin directly over the center of the shield-shaped cartilage seen on screen as the membrane.",
      "B": "Rotate to the longitudinal plane and mark the darkest gap seen between two tracheal rings.",
      "C": "Move caudally in small steps until the cartilage ends and an interval appears, then find the cricoid.",
      "D": "Press firmly to flatten the neck and measure skin-to-airway depth before naming any structure."
    },
    "answer": "C",
    "explanation": "Moving caudally until the thyroid contour ends and the interval and cricoid appear builds the needed sequence. The shield-shaped structure is the thyroid cartilage, so marking over it would place the point cranial to the membrane. Marking the darkest longitudinal gap ignores that the target is a named interval between two cartilages and that several gaps exist. Firm pressure displaces the larynx and gives a depth that does not match the real skin-to-larynx relationship.",
    "id": 265
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "A longitudinal midline image shows several bright arcs and dark gaps, and you cannot tell which gap lies just below the thyroid cartilage. What should you do?",
    "options": {
      "A": "Start at the tracheal rings, move cranially to the larger cricoid, and rebuild the sequence.",
      "B": "Choose the most prominent dark gap and mark it, since the clearest gap is most likely the membrane.",
      "C": "Average your position with the palpated point and mark halfway between the two locations.",
      "D": "Raise the gain until the cartilage borders thicken enough to show which gap is the target."
    },
    "answer": "A",
    "explanation": "Rebuilding from the rings up to the larger cricoid creates the ordered chain the target depends on. Choosing the most prominent gap treats an isolated interval as proof, which is how mislabeling happens. Averaging with palpation yields a point that matches neither set of anatomy. Raising gain thickens the bright borders and hides the interval, making the image less useful.",
    "id": 266
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "A patient is marked with the neck neutral and then positioned with head elevation and extension for induction. The airway is not yet in difficulty. How should the mark be treated?",
    "options": {
      "A": "Keep the mark, since a mark placed under ultrasound guidance stays valid in any neck position afterward.",
      "B": "Redraw the mark from memory of where the cartilages were seen in the neutral position.",
      "C": "Keep the mark only if palpation agrees, and skip any further scanning in the new position.",
      "D": "Rescan in the final position and remark, because skin moves independently of the larynx."
    },
    "answer": "D",
    "explanation": "A mark is specific to the position in which it was made, so a rescan and remark in the final position restores a verified relationship while time allows. Keeping the old mark ignores skin and larynx shifting apart with extension. Redrawing from memory repeats the error without new imaging. Using palpation as the gate brings back the unreliable method the scan was meant to improve.",
    "id": 267
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "Transverse imaging confirms the probe is centered over the airway, but a longitudinal view shows the probe sitting over the cricoid, not the membrane. What does this show?",
    "options": {
      "A": "The mark is valid because the airway center was already confirmed in the transverse plane alone.",
      "B": "Center is right but level is wrong, so the skin point must move to the membrane.",
      "C": "The longitudinal view is unreliable and should be ignored in favor of the transverse picture.",
      "D": "The trachea is deviated, so no skin mark can be placed on this patient."
    },
    "answer": "B",
    "explanation": "Center and level are separate questions, and here center is right while level is wrong, so the point must shift to the interval between thyroid cartilage and cricoid. Declaring the mark valid on center alone would place it over the cricoid. The longitudinal view is the plane that establishes level, so discarding it removes the check. Nothing in the findings suggests deviation, and a correctly centered airway argues against it.",
    "id": 268
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "Palpation suggests one interspace, while a careful two-plane scan identifies another interval with coherent anatomy in an obese patient. What is the best response?",
    "options": {
      "A": "Mark the palpated interspace, since surface landmarks are the established standard for this procedure in practice.",
      "B": "Report the discrepancy, ask a second trained operator to reproduce the target, and never average the points.",
      "C": "Place the mark midway between the palpated and ultrasound locations to reduce the largest possible error.",
      "D": "Discard the scan result and repeat the palpation until it agrees with the first impression."
    },
    "answer": "B",
    "explanation": "Disagreement is information, so state it, have a second trained operator reproduce the target, and keep the two points separate. Defaulting to the palpated point discards better evidence in exactly the patients where palpation fails. A midpoint matches neither anatomy and can land on the wrong interval. Repeating palpation until it agrees uses confirmation bias to remove the discrepancy.",
    "id": 269
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "Pooled data for cricothyroid membrane detection show an odds ratio of 3.61 (95% CI 2.20 to 5.92) for ultrasound versus palpation. Which conclusion is supported?",
    "options": {
      "A": "Ultrasound identifies the membrane faster than palpation, so every routine airway should be scanned first.",
      "B": "Ultrasound localization is perfectly accurate, so a skin mark can replace the front-of-neck access plan.",
      "C": "Ultrasound should be started once emergency front-of-neck access is required to improve accuracy.",
      "D": "Ultrasound improves correct identification, which supports pre-induction use when landmarks are uncertain."
    },
    "answer": "D",
    "explanation": "The odds ratio concerns accuracy of identification and supports use during preparation when landmarks are uncertain. The speed claim is not supported because the time difference had a confidence interval spanning zero. An odds ratio of this size does not imply perfect accuracy or remove the need for a rescue plan. Starting a scan during active failed-airway rescue is not what the evidence tested and would delay oxygenation.",
    "id": 270
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "The pooled mean difference in visualization time was -7.8 seconds with a 95% confidence interval from -26.56 to 11.6 seconds. How should you interpret it?",
    "options": {
      "A": "The interval spans zero, so no reliable time advantage has been shown for ultrasound.",
      "B": "Ultrasound saves about eight seconds every time, which justifies scanning in every patient before induction.",
      "C": "The negative sign means ultrasound was slower, so palpation should be preferred in all cases.",
      "D": "The result proves the two methods take exactly the same time in every clinical setting."
    },
    "answer": "A",
    "explanation": "A confidence interval that crosses zero means the data are compatible with a shorter, equal, or longer time, so no reliable advantage is shown. Treating the point estimate as a guaranteed saving over-reads an uncertain result. The sign alone does not mean ultrasound was slower, because the interval includes values in both directions. Failing to show a difference is not proof that times are identical.",
    "id": 271
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "During a failed intubation and failed ventilation with falling oxygen saturation, a colleague proposes scanning for the membrane first. What is the correct decision?",
    "options": {
      "A": "Complete a two-plane scan first, since an ultrasound mark is safer than palpation alone in this setting.",
      "B": "Rescan after skin preparation, because an unverified mark is more dangerous than any delay.",
      "C": "Proceed on the trained front-of-neck pathway without delaying oxygenation for any scan.",
      "D": "Ask for alternative imaging first, so the membrane can be mapped with higher certainty."
    },
    "answer": "C",
    "explanation": "Once emergency access is required, ultrasound localization must not delay rescue, and the trained pathway applies. Scanning first trades oxygenation time for localization. Waiting for a rescan after skin preparation treats the mark as more important than the patient. Alternative imaging may help a stable patient but is not appropriate while the airway is failing.",
    "id": 272
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "The thyroid cartilage is heavily calcified, and a bright shadow hides its inferior border on both planes. Which approach is best?",
    "options": {
      "A": "Treat the dark acoustic shadow as the membrane and mark its center on the skin directly.",
      "B": "Press harder with the probe so the shadow thins and the border becomes visible.",
      "C": "Mark the expected membrane position from the external midline and skip further imaging.",
      "D": "Change the angle, sweep adjacent levels, and anchor the chain to the rings and cricoid."
    },
    "answer": "D",
    "explanation": "Changing angle and sweeping from adjacent levels, anchored to the rings and cricoid, can recover the interval from reproducible boundaries. A shadow is an artifact and not the membrane. Hard pressure displaces tissue and can create a clear but misplaced target. Marking from the external midline assumes the airway lies there, which calcification and deviation make unreliable.",
    "id": 273
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "A transverse image shows strap muscle, a vessel, and an oblique cartilage edge, and the airway is not centered. Which explanation and action fit best?",
    "options": {
      "A": "The scan is off midline, so recenter on the air interface, reduce pressure, and sweep.",
      "B": "The airway is abnormal, so abandon scanning and mark the external midline of the neck instead.",
      "C": "The image is adequate, since any cartilage contour confirms the membrane level is reached.",
      "D": "The vessel shows the membrane is present, so mark directly over the vessel for access."
    },
    "answer": "A",
    "explanation": "Strap muscle, vessel, and oblique cartilage point to an off-midline view, and the fix is to recenter on the air interface and sweep. Abandoning the scan for the external midline assumes the airway lies there. A contour on its own does not confirm the membrane level, which depends on the thyroid, interval, and cricoid sequence. A vessel is a structure to avoid and is never a marker for the target.",
    "id": 274
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "After marking, the neck is prepared with antiseptic and the skin mark is partly washed away. The airway is stable and time permits. What is the best action?",
    "options": {
      "A": "Redraw the mark from memory of its earlier position, since the scan already established the location.",
      "B": "Use the faint remaining mark as proof of location and proceed without further imaging.",
      "C": "Reconfirm anatomy in the intended position and remark, or state the earlier mark is unavailable.",
      "D": "Mark the center of the exposed neck, since the airway always lies at the skin midline."
    },
    "answer": "C",
    "explanation": "A lost mark loses its authority, so reconfirm the anatomy in the intended position and remark, or communicate that the earlier mark is unavailable. Redrawing from memory repeats the error without new imaging. A faint remnant may no longer overlie the confirmed interval. The airway can be deviated, so the external midline is not a reliable substitute.",
    "id": 275
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 22,
    "question": "Which statement best describes what an ultrasound-confirmed skin mark communicates at the airway briefing?",
    "options": {
      "A": "An exact incision line that the operator should follow, regardless of any later change in neck position.",
      "B": "The membrane center in a stated neck position, with confidence, operator, and limits of the scan.",
      "C": "A guarantee of the skin-to-membrane depth that removes the need for further assessment.",
      "D": "A replacement for the shared difficult-airway plan, equipment checks, and team role allocation."
    },
    "answer": "B",
    "explanation": "A mark records a relationship at a stated time and position, and the briefing should include confidence, operator, and limits. It does not prescribe an incision line or technique. A depth is valid only when measured in a confirmed midline plane in the final position. The mark never replaces the team plan, trained technique, equipment, or role allocation.",
    "id": 276
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "Immediately after intubation, a transverse neck image shows the tracheal air-mucosa interface and a second gas-containing interface posterolateral to it. The capnogram is flat. What is the best next action?",
    "options": {
      "A": "Trust the tracheal interface and begin a full lung ultrasound survey before any other step",
      "B": "Save a longer clip first so the second interface can be reviewed in detail afterward",
      "C": "Treat as suspected esophageal placement, correct the airway, and reoxygenate per the plan",
      "D": "Raise the gain on the neck image until the second interface clarifies or fades away"
    },
    "answer": "C",
    "explanation": "Correcting the airway is right because a double tract with an absent sustained waveform is a discordant, high-risk set that favors esophageal placement and demands oxygenation and correction first. Starting a lung survey delays care and treats a dangerous neck finding as reassuring. Saving a longer clip puts documentation ahead of safety. Raising gain does not remove a real adjacent interface and only invites a more comfortable reading.",
    "id": 277
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "A patient has a single tracheal interface on neck ultrasound and a sustained capnogram. Left-sided pleural sliding is absent, while right-sided sliding is clear. What is the most appropriate interpretation?",
    "options": {
      "A": "Tracheal location is supported, and asymmetric inflation needs evaluation of depth, obstruction, and pneumothorax",
      "B": "The tube is esophageal because lung findings are unmistakably asymmetric, so it must be removed and replaced immediately",
      "C": "Bilateral ventilation is confirmed because the capnogram is sustained and the neck pattern is tracheal",
      "D": "The tube should be withdrawn at once without checking insertion depth or pressures"
    },
    "answer": "A",
    "explanation": "Treating location as supported while investigating the asymmetry is right because tracheal location and bilateral inflation are separate conclusions. Calling the tube esophageal ignores the sustained waveform and the single tracheal interface. Declaring bilateral ventilation from the capnogram confuses exhaled gas with equal lung inflation. Withdrawing blindly skips depth, pressures, and the other causes of absent sliding such as pneumothorax and adhesion.",
    "id": 278
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "During cardiac arrest with compressions ongoing, a freshly placed tube gives a very weak carbon dioxide trace. Neck ultrasound shows a single tracheal interface. How should this be handled?",
    "options": {
      "A": "Accept low flow as the explanation and stop further confirmation to avoid interrupting the compressions",
      "B": "Remove the tube immediately because any weak waveform proves that placement is esophageal",
      "C": "Rely on the single neck image and discard the capnography result as uninterpretable",
      "D": "Keep the neck image as support, check the circuit and lungs, and demand waveform recovery"
    },
    "answer": "D",
    "explanation": "Using the neck image as one supporting piece of evidence while checking the circuit and the lungs, then requiring a sustained waveform after circulation returns, is right because low flow can weaken the trace despite tracheal placement. Assuming low flow and stopping confirmation can miss an esophageal tube. Removing the tube on a weak trace alone ignores that low flow is a recognized limitation. Discarding capnography lets one ultrasound sign overrule the contrary evidence.",
    "id": 279
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "A learner states that bilateral lung sliding after intubation confirms correct tube position. Which response is most accurate?",
    "options": {
      "A": "Sliding confirms depth in adults, although it is less dependable in small children",
      "B": "Sliding shows pleural motion at scanned sites but not tip depth or later displacement",
      "C": "Sliding is valid only when M-mode and color Doppler are both recorded at each site",
      "D": "Sliding excludes both esophageal and endobronchial placement with the same level of reliability"
    },
    "answer": "B",
    "explanation": "Bilateral sliding shows pleural motion at the scanned sites, and says nothing about where the tip lies, so the statement overreaches. Depth is not confirmed by sliding in any age group. Neither M-mode nor color Doppler converts sliding into a depth test. Sliding does not exclude esophageal placement, and it cannot reliably separate a tube at a safe depth from one in a bronchus or one that will migrate.",
    "id": 280
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "Before intubating, an anesthesiologist plans real-time neck ultrasound. Which setup best fits the technique?",
    "options": {
      "A": "Place the probe longitudinally over the thyroid cartilage so it steadies the larynx during laryngoscopy",
      "B": "Scan only after the tube is secured, which keeps the passage moment from being watched",
      "C": "Hold a transverse suprasternal probe including the esophageal region, clear of laryngoscopy",
      "D": "Apply firm pressure to flatten the trachea so the tube passage is easier to appreciate"
    },
    "answer": "C",
    "explanation": "A transverse probe at the suprasternal trachea that includes the esophageal region and stays clear of laryngoscopy is the described approach, since the passage sign is brief and must be watched. A longitudinal probe over the thyroid cartilage obstructs the airway operator. Scanning after securing the tube is the static method, not the dynamic one. Firm pressure shifts the trachea and can collapse the esophagus, distorting the relationship.",
    "id": 281
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "A patient with prior pleurodesis on the left has absent left sliding after intubation. The tube is tracheal by direct view and capnography. What is the best interpretation?",
    "options": {
      "A": "Left mainstem intubation is certain, so the tube should be advanced a short distance",
      "B": "A left pneumothorax is certain, so a chest drain is indicated at once without further imaging",
      "C": "The tube is esophageal because one lung is not sliding, despite the waveform and direct view",
      "D": "Sliding may be absent at baseline, so use prior records and another left-lung method"
    },
    "answer": "D",
    "explanation": "Comparing with prior documentation and choosing another method is right because pleurodesis can abolish sliding at baseline and make the sign unreliable on that side. Advancing the tube would worsen any real depth problem and is not supported. Calling pneumothorax certain and draining the chest treats a chronic limitation as an acute finding. Calling the tube esophageal contradicts direct visualization and the capnogram.",
    "id": 282
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "Which statement best describes what neck ultrasound can show about a tracheal tube?",
    "options": {
      "A": "It supports tracheal versus esophageal location but cannot reliably give tip-to-carina distance",
      "B": "It gives the tip-to-carina distance within a few millimeters in most adults when the carinal region is scanned",
      "C": "It can replace waveform capnography whenever the neck image is clear and sharp",
      "D": "It confirms correct cuff pressure and luminal patency in a standard focused scan of the neck"
    },
    "answer": "A",
    "explanation": "Supporting tracheal versus esophageal location without giving tip-to-carina distance is right, since depth needs markings, radiography, bronchoscopy, or another validated method. Millimeter depth measurement is not a property of standard neck imaging. Replacing capnography contradicts the adjunct role of ultrasound. Cuff pressure and full luminal patency are not directly established by a standard focused examination.",
    "id": 283
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "A patient is turned prone. Capnography persists but oxygenation worsens and airway pressure rises. Right inflation is present and left inflation is absent. What is the best initial approach?",
    "options": {
      "A": "Document the original confirmation as sufficient because the waveform persists on the monitor and the tube remains secured",
      "B": "Check depth and fixation, compare pressure with volume, and weigh migration, obstruction, and pneumothorax",
      "C": "Withdraw the tube several centimeters at once, since the prone position pushes tubes deeper",
      "D": "Stop lung scanning and attribute the change to dependent atelectasis from the prone position"
    },
    "answer": "B",
    "explanation": "Checking depth, fixation, and pressure against volume while weighing migration, obstruction, and pneumothorax is right because the original confirmation is historical after a major position change. Leaning on the old confirmation ignores that a tube can migrate while the waveform persists. A large blind withdrawal assumes a fixed rule for movement, which varies by anatomy and fixation. Assuming atelectasis stops the search before the dangerous causes are excluded.",
    "id": 284
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "An examiner wants to record the findings of a tube confirmation. Which entry is strongest?",
    "options": {
      "A": "Tube confirmed by ultrasound at bedside, so no additional chart detail about views, waveform, or depth is needed",
      "B": "Bilateral sliding was seen, so tube placement and tube depth are both correct",
      "C": "Neck ultrasound is consistent with a tracheal tube, so no other methods were needed",
      "D": "Dynamic neck scan showed tracheal passage; waveform sustained; bilateral sliding present; depth method named"
    },
    "answer": "D",
    "explanation": "Naming each method with its result is right because it states whether location, inflation, and depth were each addressed. A vague statement hides what was and was not shown. Equating sliding with correct placement and depth repeats a known pitfall. Saying no other methods were needed lets one adjunct stand in for the central confirmation standard.",
    "id": 285
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "A pooled analysis reports mean confirmation times of 19.62 seconds for POCUS and 22.46 seconds for standard methods, with timing heterogeneity above 99%. What conclusion is appropriate?",
    "options": {
      "A": "Ultrasound should replace capnography, since it saves about three seconds per patient",
      "B": "The result proves ultrasound is faster in every airway setting and for every operator group",
      "C": "The timing gap should not be generalized as a speed advantage, since studies vary widely",
      "D": "The timing gap shows that the pooled accuracy figures are unreliable and should be set aside"
    },
    "answer": "C",
    "explanation": "Declining to generalize the timing difference is right because extreme heterogeneity means the average hides large variation between settings and operators. Replacing capnography on a few seconds is unsupported and contradicts the adjunct role. Claiming faster in every setting overstates a pooled mean. Ignoring the accuracy figures confuses timing heterogeneity with the moderate heterogeneity reported for sensitivity and specificity.",
    "id": 286
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "A neck scan is attempted on a patient with severe subcutaneous emphysema. The probe shows dirty shadowing and no clear tracheal interface. What is the correct way to report and proceed?",
    "options": {
      "A": "Call the scan nondiagnostic and rely on direct view, capnography, and other methods",
      "B": "Report a normal tracheal pattern, since no second interface is seen on the image",
      "C": "Increase probe pressure and gain repeatedly until an interface finally appears on screen",
      "D": "Report absent sliding on both sides and begin treatment for bilateral pneumothorax right away"
    },
    "answer": "A",
    "explanation": "Labeling the scan nondiagnostic and using the other confirmation methods is right because gas obscures the anatomy and an unavailable result is not a normal one. Calling the pattern normal treats an absent view as an absence of a second tract. Repeated gain and pressure changes rarely restore anatomy and delay action. Absent sliding cannot be reported when the pleural line was never identified.",
    "id": 287
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 23,
    "question": "The airway team is replacing a tracheal tube over an exchange catheter. Which statement best reflects confirmation practice?",
    "options": {
      "A": "The catheter guarantees the new tube followed the same path, so confirmation is optional here",
      "B": "Neck ultrasound alone can show the full distal course of the exchange down to the carina",
      "C": "Prepare capnography beforehand and recheck depth, since the tube may sit too high or low",
      "D": "Skip depth assessment if the waveform appears within a few breaths of the exchange"
    },
    "answer": "C",
    "explanation": "Preparing capnography and lung assessment before the exchange and rechecking depth is right because an exchange is a new confirmation event. A catheter does not guarantee the replacement's path. Neck ultrasound cannot show the complete distal course. A waveform appearing quickly supports tracheal ventilation, but a tube can be tracheal and still too shallow or too deep.",
    "id": 288
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "Immediately after intubation, the capnogram is absent, oxygen saturation is falling, and airway pressure is high. A colleague asks you to complete gastric, lung, cardiac, and airway views in sequence. What is the best first step?",
    "options": {
      "A": "Check the circuit and tube at once and confirm tracheal location, using neck views if quick.",
      "B": "Acquire a four-chamber cardiac view first to exclude a primary pump problem before touching the airway or circuit.",
      "C": "Image the gastric antrum to decide whether regurgitation explains the falling saturation.",
      "D": "Complete all four domains in a fixed order so that no possible cause is missed along the way."
    },
    "answer": "A",
    "explanation": "Circuit and tube checks with airway confirmation answer the immediate question and outrank a cardiac survey when tube location is uncertain. Starting with the heart delays the leading threat. Gastric imaging cannot diagnose aspiration and does not address tube location. A ritual four-domain sequence wastes time and ignores the rule that the threat selects the first domain.",
    "id": 289
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "During hypotension with rising airway pressure, the right anterior pleural line shows absent sliding, no B-lines, and a lung point. The left lung slides. The RV is newly enlarged and the LV is underfilled. What is the best interpretation and action?",
    "options": {
      "A": "Coherent pneumothorax pattern with obstructive physiology: treat through the emergency pathway and repeat views afterward.",
      "B": "Absent sliding alone is nonspecific, so wait for a formally interpreted chest radiograph before any intervention is attempted.",
      "C": "The small LV shows isolated hypovolemia, so give a fluid bolus and rescan at a later time.",
      "D": "RV enlargement proves pulmonary embolism, so start therapy directed at embolic disease right away."
    },
    "answer": "A",
    "explanation": "Absent sliding with absent B-lines, a lung point, and new RV stress in a deteriorating patient is a coherent pattern that should accelerate treatment, and tension physiology should not wait for a full sign set. Waiting for a radiograph delays action. A small LV can reflect obstruction and ventricular interaction, not only volume loss. RV stress shows loading, not the specific cause.",
    "id": 290
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "A patient in shock has a small, vigorous LV. Surgical bleeding is ongoing, the RV is also enlarged, and one lung lacks sliding. Which approach is best?",
    "options": {
      "A": "Label the shock hypovolemic because the LV is small, and give volume alone until the lung finding resolves.",
      "B": "Stop scanning because mixed findings cannot be interpreted reliably at the bedside by a focused examination.",
      "C": "Treat the obstructive pattern while continuing hemorrhage control and blood replacement, then repeat cardiac and lung views.",
      "D": "Attribute the entire hemodynamic collapse to the lung finding alone and pause blood replacement during decompression and reassessment."
    },
    "answer": "C",
    "explanation": "Two mechanisms are active, so each needs treatment and its own reassessment. A small vigorous LV does not by itself prescribe fluid when the RV is loaded. Mixed findings call for ranked mechanisms and escalation, not abandoning the scan. Stopping blood replacement ignores ongoing loss, which an untreated obstruction does not explain away.",
    "id": 291
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "A colleague reports \"the scan is negative\" in a patient with persistent hypoxemia. Only the right anterior chest was imaged. What is the best response?",
    "options": {
      "A": "Accept the report and stop the search for a pulmonary cause, since the scan was reassuring.",
      "B": "Ask for the domains, sites, and image adequacy, and treat unseen territory as unresolved.",
      "C": "Repeat the same anterior view several times until the image eventually becomes positive.",
      "D": "Add gastric imaging to settle the cause of the hypoxemia before any other step."
    },
    "answer": "B",
    "explanation": "A negative result applies only to the zones examined, and focused views sample limited anatomy. Accepting a limited negative as clearance risks missing dependent or regional disease. Repeating an unchanged view does not widen coverage. Gastric imaging does not explain hypoxemia or settle the pulmonary question.",
    "id": 292
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "After regurgitation during induction and airway control, saturation falls. A lung scan one minute later shows normal anterior sliding and no consolidation. What does this support?",
    "options": {
      "A": "Aspiration is excluded because the early lung scan was normal in all the anterior zones.",
      "B": "It does not exclude evolving aspiration, so treat the event and follow lung findings.",
      "C": "A gastric scan can now confirm that aspiration occurred and show how much material was inhaled.",
      "D": "The hypoxemia must be cardiac in origin, so lung imaging can stop at this point."
    },
    "answer": "B",
    "explanation": "Early aspiration may not yet be visible, and normal anterior sliding does not exclude dependent pathology. Ultrasound findings in aspiration are nonspecific. Gastric imaging cannot confirm that aspiration happened. Declaring a cardiac cause ignores the clear clinical event and the need for a serial lung baseline.",
    "id": 293
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "A fluid bolus raises arterial pressure in a patient with a small vigorous LV. Oxygenation then worsens and B-lines increase. What is the best interpretation?",
    "options": {
      "A": "The response is complete because arterial pressure improved after the bolus was given.",
      "B": "The new B-lines are chronic and can be ignored in this setting without further thought.",
      "C": "A vigorous LV proves more fluid is still needed, so the bolus should simply be continued.",
      "D": "Pressure improved but a pulmonary cost appeared, so reassess flow and congestion first."
    },
    "answer": "D",
    "explanation": "One improved variable does not close the loop; benefit and adverse cost must be recorded together. Treating pressure alone as success hides worsening oxygenation. New B-lines after a bolus may be an acute change, not a chronic finding. A vigorous LV does not independently prescribe fluid when congestion appears.",
    "id": 294
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "A needle decompression is performed for a suspected right pneumothorax. What is the best reassessment?",
    "options": {
      "A": "Repeat the same pleural, ventilation, oxygenation, and circulation measures under matched conditions and timestamp them.",
      "B": "Rely on the first scan because the pattern was decisive and no repeat views or timestamps are needed.",
      "C": "Image only the left lung, since the right side has already been treated.",
      "D": "Record the response from memory after stabilization, once the patient is comfortably settled in the postanesthesia recovery unit."
    },
    "answer": "A",
    "explanation": "Reassessment should use comparable views and conditions so that a change can be claimed. The first scan predates the intervention and cannot show its effect. Scanning only the untreated side tests nothing about the treated side. Reconstructing findings from memory is not acceptable when images could be obtained.",
    "id": 295
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "Cardiac arrest occurs with uncertain airway position and compressions are ongoing. When should ultrasound be used?",
    "options": {
      "A": "Continuously during compressions so that a complete image set can be built, accepting longer pauses.",
      "B": "Only after return of circulation, not at any point during the arrest itself.",
      "C": "In a planned pause, with a specific reversible-cause question, without extending the pause.",
      "D": "Use one cardiac view to make a prognostic decision about stopping resuscitation."
    },
    "answer": "C",
    "explanation": "Compressions and defibrillation take priority, and ultrasound belongs in short planned pauses aimed at a stated question. Continuous scanning interferes with resuscitation. Waiting until return of circulation forgoes a possible reversible-cause finding. One view should not support unsupported prognostic decisions.",
    "id": 296
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "After sudden desaturation in a prone patient, standard views cannot be obtained. A limited scan shows no anterior pneumothorax pattern in the accessible zones. What is the best action?",
    "options": {
      "A": "Conclude that no pleural problem exists and stop the workup at this point.",
      "B": "Delay repositioning until a full set of standard views has been obtained.",
      "C": "Switch immediately to gastric imaging to look for another explanation of the desaturation in this prone patient now.",
      "D": "Treat the scan as limited, correct mechanical problems, and reposition or escalate if instability persists."
    },
    "answer": "D",
    "explanation": "A limited negative in an inaccessible position should not delay repositioning or advanced assessment. Calling the pleura clear overstates what accessible zones can show. Waiting for ideal views delays correction. Gastric imaging does not address the unresolved cardiopulmonary question.",
    "id": 297
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "The capnogram disappears and the ventilator shows low delivered volume. Neck ultrasound is nondiagnostic because of subcutaneous gas. What should happen?",
    "options": {
      "A": "Assume low flow is the cause and keep ventilating through the tube while ventilator settings are adjusted.",
      "B": "Delay any change until the neck can be imaged clearly by another operator.",
      "C": "Treat esophageal placement as possible, correct the airway, and reoxygenate according to plan.",
      "D": "Reassure the team because the lungs slide on both sides during ventilation."
    },
    "answer": "C",
    "explanation": "When esophageal placement cannot be excluded rapidly, the tube should be removed and the patient reoxygenated. Low flow should not become the default explanation for incompatible evidence. Waiting for a nondiagnostic modality delays correction. Sliding does not establish tube location.",
    "id": 298
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "A team member says \"POCUS found the cause\" after seeing RV enlargement in a hypotensive patient. How should the statement be revised?",
    "options": {
      "A": "Name pulmonary embolism as the cause and stop further assessment of the patient at this point.",
      "B": "Remove the finding because chronic RV enlargement is always incidental to the event.",
      "C": "Report RV stress as a supported pattern, list alternatives, and keep searching for the cause.",
      "D": "State that the scan was normal because the LV moves well on the same view."
    },
    "answer": "C",
    "explanation": "RV enlargement shows right-heart stress but not its cause, which may include ventilation, hypoxic vasoconstriction, embolic load, or chronic disease. Naming embolism overstates the finding. Chronic enlargement may be old, but it cannot simply be dismissed without comparison. A moving LV does not make a scan with new RV stress normal.",
    "id": 299
  },
  {
    "domain": "airway_ultrasound",
    "chapter": 24,
    "question": "During a rescue scan the resuscitation leader notes that the probe now blocks access for an urgent procedure. What should the operator do?",
    "options": {
      "A": "Finish the current view before relocating the probe or the machine out of the way of the team.",
      "B": "Stop or change windows, then resume when scanning no longer delays the necessary action.",
      "C": "Hand the probe to another clinician without telling the team about the change in roles.",
      "D": "Continue scanning and report the findings afterward to the resuscitation leader."
    },
    "answer": "B",
    "explanation": "Scanning must stop when it blocks access or delays an immediately necessary action. Finishing a view first prioritizes the image over treatment. Silent role changes remove clarity about who leads. Continuing and reporting afterward leaves the team without the information it needs and keeps access blocked.",
    "id": 300
  }
];
