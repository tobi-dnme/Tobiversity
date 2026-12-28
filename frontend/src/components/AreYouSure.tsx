import "./comp-styles/AreYouSure.css"

type AreYouSureProps = {
    onYes: () => void;
    onNo: () => void;
    message: string;
    saving: boolean;
}

function AreYouSure({ onYes, onNo, message, saving} : AreYouSureProps) {
    return (
    <div className="dialog-overlay">
      <div className="dialog-box" role="dialog">
        <p className="dialog-message">{message}</p>
        <div className="dialog-buttons">
          <button type="button" className="dialog-yes" onClick={onYes} disabled={saving}>
            {saving ? "Please wait..." : "Yes"}
          </button>
          <button type="button" className="dialog-no" onClick={onNo} disabled={saving}>
            No
          </button>
        </div>
      </div>
    </div>
  );
}

export default AreYouSure;
