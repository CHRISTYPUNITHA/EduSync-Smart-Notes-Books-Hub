import React, { useState, useEffect } from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
  pdf,
  Image,
} from "@react-pdf/renderer";
import {
  Close as CloseIcon,
  Download as DownloadIcon,
  Visibility as PreviewIcon,
} from "@mui/icons-material";
import collegeLogo from "../assets/images/easc.jpeg";

// PDF Styles
const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 12,
    fontFamily: "Helvetica",
  },
  header: {
    textAlign: "center",
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
    backgroundColor: "transparent",
    alignSelf: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E3A8A",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: "#4B5563",
    marginBottom: 15,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 15,
  },
  billInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  infoColumn: {
    width: "48%",
  },
  infoLabel: {
    fontSize: 10,
    color: "#6B7280",
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 8,
  },
  table: {
    display: "flex",
    width: "100%",
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#1E40AF",
    color: "white",
    paddingVertical: 10,
    padding: "10px 15px 10px 15px",
    fontWeight: "bold",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingVertical: 10,
  },
  tableCell: {
    flex: 1,
    paddingHorizontal: 1,
    fontSize: 11,
    textAlign: "center",
  },
  transactionCell: {
    flex: 1,
    textAlign: "left",
    paddingHorizontal: 5,
    color: "#FFFFFF",
    // backgroundColor: "#10B981",
    borderRadius: 4,
    paddingVertical: 2,
  },
  returnedTransaction: {
    backgroundColor: "#F59E0B",
  },
  totals: {
    marginTop: 20,
    alignSelf: "flex-end",
    width: "40%",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  totalLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  totalValue: {
    fontSize: 12,
    fontWeight: "bold",
  },
  grandTotal: {
    fontSize: 14,
    fontWeight: "extrabold",
    color: "#1E40AF",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 10,
    color: "#9CA3AF",
  },
});
const formatISBN = (isbn) => {
  if (!isbn) return "N/A";

  const str = isbn.toString();
  if (str.length === 13) {
    return `${str.slice(0, 3)}-${str.slice(3, 4)}-${str.slice(
      4,
      7
    )}-${str.slice(7, 12)}-${str.slice(12)}`;
  } else if (str.length === 10) {
    return `${str.slice(0, 1)}-${str.slice(1, 4)}-${str.slice(
      4,
      9
    )}-${str.slice(9)}`;
  }
  return str;
};
const BillPDF = ({ billData, logo }) => {
  const subtotal = billData.reduce(
    (sum, item) => sum + (item?.totalCost || 0),
    0
  );
  const transactionTypes = [
    ...new Set(billData.map((item) => item.transactionType)),
  ];

  const tax = subtotal * 0.05;
  const grandTotal = subtotal + tax;

  return (
    <Document>
      <Page size="A3" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          {logo && <Image src={logo} style={styles.logo} />}
          <Text style={styles.title}>ERODE ARTS & SCIENCE COLLEGE</Text>
          <Text style={styles.subtitle}>
            Books & Notes Distribution Management System
          </Text>
        </View>

        <View style={styles.divider} />

        {/* Bill Information */}
        <View style={styles.billInfo}>
          <View style={styles.infoColumn}>
            <Text style={styles.infoLabel}>BILL TO:</Text>
            <Text style={styles.infoValue}>The Principal</Text>
            <Text style={styles.infoValue}>Erode Arts and Science College</Text>
            <Text style={styles.infoValue}>Erode-638009 </Text>
          </View>
          <View style={styles.infoColumn}>
            <Text style={styles.infoLabel}>BILL DETAILS :</Text>
            <Text style={styles.infoValue}>{transactionTypes.join(", ")}</Text>
            <Text style={styles.infoLabel}>DATE:</Text>
            <Text style={styles.infoValue}>
              {new Date().toLocaleDateString()}
            </Text>
          </View>
        </View>

        {/* Items Table */}
        <View style={styles.table}>
          {/* Table Header */}
          <View style={styles.tableHeader}>
            <Text style={[styles.tableCell, { flex: 0.5 }]}>S.No</Text>
            <Text style={styles.tableCell}>Date</Text>
            <Text style={styles.tableCell}>ISBN</Text>
            <Text style={styles.tableCell}>Item</Text>
            <Text style={styles.tableCell}>Qty</Text>
            <Text style={styles.tableCell}>Price</Text>
            <Text style={styles.tableCell}>Total</Text>
          </View>

          {/* Table Rows */}
          {billData.map((item, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 0.5 }]}>{index + 1}</Text>
              <Text style={styles.tableCell}>{item?.date || "-"}</Text>
              <Text style={styles.tableCell}>
                {formatISBN(item?.isbn) || "-"}
              </Text>
              <Text style={styles.tableCell}>{item?.title || "-"}</Text>
              <Text style={styles.tableCell}>{item?.quantity || 0}</Text>
              <Text style={styles.tableCell}>
                Rs.&nbsp;{(item?.price || 0).toFixed(2)}
              </Text>
              <Text style={styles.tableCell}>
                Rs.&nbsp;{(item?.totalCost || 0).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totals}>
          {/* <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal:</Text>
            <Text style={styles.totalValue}>
              Rs.&nbsp;{subtotal.toFixed(2)}
            </Text>
          </View> */}
          {/* <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Tax (5%):</Text>
            <Text style={styles.totalValue}>Rs.&nbsp;{tax.toFixed(2)}</Text>
          </View> */}
          <View style={[styles.totalRow, { marginTop: 10 }]}>
            <Text style={[styles.totalLabel, styles.grandTotal]}>
              Grand Total:
            </Text>
            <Text style={[styles.totalValue, styles.grandTotal]}>
              Rs.&nbsp;{grandTotal.toFixed(2)}
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text>
            Thank you for your transaction. Please retain this receipt for your
            records.
          </Text>
        </View>
      </Page>
    </Document>
  );
};

const Bill = ({ cancel, billData }) => {
  const [logoBase64, setLogoBase64] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const subtotal = billData.reduce((sum, item) => sum + item?.totalCost, 0);
  const tax = subtotal * 0.05;
  const grandTotal = subtotal + tax;
  useEffect(() => {
    // Convert image to base64 when component mounts
    const convertImageToBase64 = async () => {
      try {
        const response = await fetch(collegeLogo);
        const blob = await response.blob();
        const reader = new FileReader();
        reader.onloadend = () => {
          setLogoBase64(reader.result);
        };
        reader.readAsDataURL(blob);
      } catch (error) {
        console.error("Error converting image to base64:", error);
      }
    };

    convertImageToBase64();
  }, []);

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const doc = <BillPDF billData={billData} logo={logoBase64} />;
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      window.open(url);
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl overflow-hidden">
        {/* Preview Header */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-6 text-center text-white">
          <h1 className="text-2xl font-bold">Document Preview</h1>
          <p className="text-blue-100 mt-1">
            Review your bill before downloading
          </p>
        </div>

        {/* Preview Content with improved table spacing */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-center mb-4">
            <div className="border border-gray-300 p-2 rounded-lg shadow-inner bg-gray-50 w-full max-w-4xl overflow-x-auto">
              <div className="min-w-[800px] bg-white p-4 shadow-sm border border-gray-200">
                {/* Mock PDF Preview */}
                <div className="text-center mb-4">
                  <div className="inline-block bg-blue-100 p-2 rounded-full mb-2">
                    <img
                      src={collegeLogo}
                      alt="College Logo"
                      className="h-12 mx-auto"
                    />
                  </div>
                  <h2 className="text-lg font-bold text-blue-800">
                    ERODE ARTS & SCIENCE COLLEGE
                  </h2>
                  <p className="text-sm text-gray-600">
                    Books & Notes Distribution Management System
                  </p>
                </div>

                {/* Improved Table with proper spacing */}
                <div className="border border-gray-200 rounded overflow-hidden mb-4">
                  <div className="grid grid-cols-8 bg-blue-600 text-white text-sm">
                    {[
                      "S.No",
                      "Date",
                      "ISBN",
                      "Item",
                      "Type",
                      "Qty",
                      "Price",
                      "Total",
                    ].map((header, i) => (
                      <div
                        key={i}
                        className={`p-3 text-center font-medium ${
                          i === 3 ? "min-w-[120px]" : "min-w-[80px]"
                        }`}
                      >
                        {header}
                      </div>
                    ))}
                  </div>
                  {billData.map((item, i) => (
                    <div
                      key={i}
                      className={`grid grid-cols-8 text-sm ${
                        i % 2 === 0 ? "bg-white" : "bg-gray-50"
                      }`}
                    >
                      <div className="p-3 text-center min-w-[40px]">
                        {i + 1}
                      </div>
                      <div className="p-3 text-center min-w-[100px]">
                        {item?.date.split("T")[0] || "-"}
                      </div>
                      <div className="p-3 text-center min-w-[120px]">
                        {formatISBN(item?.isbn)}
                      </div>
                      <div className="p-3 text-center min-w-[120px]">
                        {item?.title || "-"}
                      </div>
                      <div className="p-3 text-center min-w-[100px]">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs text-white ${
                            item?.transactionType === "Returned"
                              ? "bg-orange-500"
                              : "bg-green-500"
                          }`}
                        >
                          {item?.transactionType || "-"}
                        </span>
                      </div>
                      <div className="p-3 text-center min-w-[60px]">
                        {item?.quantity || 0}
                      </div>
                      <div className="p-3 text-center min-w-[80px]">
                        ₹ {(item?.price || 0).toFixed(2)}
                      </div>
                      <div className="p-3 text-center min-w-[80px]">
                        ₹ {(item?.totalCost || 0).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="text-right pr-4">
                  <p className="text-sm">Subtotal: ₹ {subtotal}</p>
                  <p className="text-sm">Tax (5%): ₹ {tax}</p>
                  <p className="font-bold text-blue-700">
                    Grand Total: ₹ {grandTotal}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-gray-50 flex justify-between items-center">
          <button
            onClick={cancel}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-100 flex items-center transition"
          >
            <CloseIcon className="mr-2" fontSize="small" />
            Close Preview
          </button>
          <div className="flex space-x-3">
            <button
              onClick={generatePDF}
              disabled={isGenerating}
              className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 flex items-center transition disabled:opacity-50"
            >
              <PreviewIcon className="mr-2" fontSize="small" />
              {isGenerating ? "Generating..." : "Open Full Preview"}
            </button>
            <PDFDownloadLink
              document={<BillPDF billData={billData} logo={logoBase64} />}
              fileName="bill.pdf"
            >
              {({ loading }) => (
                <button
                  className={`px-4 py-2 rounded-lg flex items-center transition ${
                    loading ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
                  } text-white`}
                  disabled={loading}
                >
                  <DownloadIcon className="mr-2" fontSize="small" />
                  {loading ? "Generating PDF..." : "Download PDF"}
                </button>
              )}
            </PDFDownloadLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bill;
