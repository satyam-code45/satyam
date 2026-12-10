import { profile } from "@/data/profile";

/* the intro screen; HomeEffects types the log lines in and dismisses it */
export default function Boot() {
  return (
    <div id="boot" role="dialog" aria-label="Intro">
      <div className="scan" />
      <button className="boot-skip" type="button">skip intro</button>
      <div className="boot-box">
        <div className="boot-title">{profile.boot.title}</div>
        <div className="boot-sub">{profile.boot.sub}</div>
        <div className="boot-log" id="log" aria-live="polite" />
        <div className="bar"><i id="bar" /></div>
        <div className="boot-hint">PRESS ANY KEY TO ENTER</div>
      </div>
    </div>
  );
}
