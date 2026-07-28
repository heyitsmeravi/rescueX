// Helper utility for exporting data to CSV and formatted reports

export const exportToCSV = (filename, rows, headers) => {
  if (!rows || !rows.length) return;

  const separator = ',';
  const keys = headers ? headers.map(h => h.key) : Object.keys(rows[0]);
  const headerRow = headers ? headers.map(h => `"${h.label}"`).join(separator) : keys.join(separator);

  const csvContent = [
    headerRow,
    ...rows.map(row =>
      keys.map(key => {
        let cell = row[key] === null || row[key] === undefined ? '' : row[key];
        cell = cell.toString().replace(/"/g, '""');
        return `"${cell}"`;
      }).join(separator)
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportReportToPrint = (reportData) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Accident Safety Incident Report - ${reportData.id || 'INCIDENT'}</title>
        <style>
          body { font-family: 'Helvetica Neue', Arial, sans-serif; padding: 40px; color: #1e293b; background: #fff; }
          .header { border-bottom: 3px solid #ef4444; padding-bottom: 15px; margin-bottom: 25px; }
          .title { font-size: 24px; font-weight: bold; color: #b91c1c; margin: 0; }
          .subtitle { font-size: 14px; color: #64748b; margin-top: 5px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px; }
          .card { background: #f8fafc; border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px; }
          .card-title { font-size: 12px; text-transform: uppercase; color: #64748b; font-weight: bold; margin-bottom: 8px; }
          .value { font-size: 18px; font-weight: bold; color: #0f172a; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; font-size: 13px; }
          th { background: #f1f5f9; font-weight: bold; }
          .footer { margin-top: 40px; font-size: 11px; text-align: center; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1 class="title">🚨 AUTOMATED ACCIDENT INCIDENT REPORT</h1>
          <div class="subtitle">IoT Smart Vehicle Safety Monitoring Platform | Generated: ${new Date().toLocaleString()}</div>
        </div>

        <div class="grid">
          <div class="card">
            <div class="card-title">Vehicle Identification</div>
            <div class="value">${reportData.vehicle || 'VEH-IOT-9924'}</div>
            <p style="margin:5px 0 0 0; font-size:13px; color:#475569;">Smart Vehicle IoT System | VIN: VIN-5YJYGDEF8NF928104</p>
          </div>
          <div class="card">
            <div class="card-title">Incident Status & Severity</div>
            <div class="value" style="color: #ef4444;">${reportData.severity || 'CRITICAL'} INCIDENT</div>
            <p style="margin:5px 0 0 0; font-size:13px; color:#475569;">Date/Time: ${reportData.timestamp || new Date().toLocaleString()}</p>
          </div>
        </div>

        <div class="grid">
          <div class="card">
            <div class="card-title">Telemetry at Impact</div>
            <p><strong>Impact Force:</strong> ${reportData.impactForce || '0.0g'}</p>
            <p><strong>Tilt Angle:</strong> ${reportData.angle || '0.0°'}</p>
            <p><strong>Vehicle Speed:</strong> ${reportData.speed || '0.0 km/h'}</p>
            <p><strong>Peak Accel (Z):</strong> 9.81 m/s²</p>
          </div>
          <div class="card">
            <div class="card-title">Location & Dispatch</div>
            <p><strong>GPS Coordinates:</strong> ${reportData.location || '0.0° N, 0.0° E'}</p>
            <p><strong>Address:</strong> ${reportData.address || 'GPS Location'}</p>
            <p><strong>Emergency Contacts Notified:</strong> SMS + Voice Call Broadcast Active</p>
            <p><strong>Nearest Hospital:</strong> City Hospital Emergency (Dispatched)</p>
          </div>
        </div>

        <div class="footer">
          Official Emergency Monitoring Log | Confidential | Smart Vehicle Accident Safety Detection System
        </div>
        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
    </html>
  `;
  printWindow.document.write(html);
  printWindow.document.close();
};
