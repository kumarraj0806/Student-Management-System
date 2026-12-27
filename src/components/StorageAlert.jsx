import {
  AlertTriangle,
  Database,
  RefreshCw,
} from "lucide-react";

import "../styles/storage.css";

function StorageAlert({ message, storageReady }) {
  if (!message) {
    return null;
  }

  return (
    <div className="storage-alert" role="alert">
      <div className="storage-alert-icon">
        <AlertTriangle size={24} />
      </div>

      <div className="storage-alert-content">
        <h3>
          {storageReady
            ? "Unable to Save Records"
            : "Storage Loading Failed"}
        </h3>

        <p>{message}</p>

        <div className="storage-alert-details">
          <Database size={16} />

          <span>
            {storageReady
              ? "Recent changes may not be saved permanently."
              : "Automatic saving is disabled to protect existing records."}
          </span>
        </div>

        <p className="storage-alert-note">
          Avoid refreshing or closing this page
          until the storage issue is resolved.
        </p>
      </div>

      <div className="storage-alert-status">
        <RefreshCw size={15} />
        Storage issue
      </div>
    </div>
  );
}

export default StorageAlert;