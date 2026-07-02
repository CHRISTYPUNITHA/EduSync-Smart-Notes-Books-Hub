import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import customFetch from "../utilits/customFetch";
import { IssueForm, Title } from "../components";
import { toast } from "react-toastify";
import ReplyIcon from "@mui/icons-material/Reply";
import { Loading } from "../Loading";
import {
  ArrowLeftIcon,
  PencilIcon,
  CheckIcon,
  XMarkIcon,
  CurrencyRupeeIcon,
  AcademicCapIcon,
  IdentificationIcon,
  CakeIcon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

const StudentDetails = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState({});
  const [distribution, setDistribution] = useState([]);
  const navigate = useNavigate();
  const [isFormVisible, setFormVisible] = useState(false);
  const [edit, setEdit] = useState(true);
  const [form, setForm] = useState("single");

  const fetchDetails = useCallback(async () => {
    try {
      setLoading(true);
      const response = await customFetch.get(`/admin/student/${id}`);
      setStudent(response?.data?.student);
      setDistribution(response?.data?.issuedItems);
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error(
        error?.response?.data?.message || "Failed to load student details"
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const financialDetails = React.useMemo(() => {
    const totalIssuedAmount = distribution.reduce(
      (sum, amt) => sum + amt?.price,
      0
    );
    const remainingFees = (student?.fees || 0) - totalIssuedAmount;
    const isPaid = student?.fees <= totalIssuedAmount;

    return {
      totalIssuedAmount,
      remainingFees,
      isPaid,
    };
  }, [distribution, student?.fees]);

  const handleEdit = () => {
    setEdit(false);
  };

  const handleCancelEdit = () => {
    setEdit(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      setLoading(true);
      const response = await customFetch.put(
        `/auth/student/update/${student?._id}`,
        data
      );
      toast.success(response?.data?.message);
      setTimeout(() => {
        fetchDetails();
        setEdit(true);
      }, 500);
    } catch (error) {
      console.error("Update error:", error);
      toast.error(error?.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (id) => {
    try {     
      const response = await customFetch.get(`/admin/return-stock/${id}`);
      toast.success(response?.data?.message);
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loading />
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-2 rounded-lg bg-white shadow-xs hover:bg-gray-50 transition-colors duration-150 text-gray-600 hover:text-gray-800"
              aria-label="Return to dashboard"
            >
              <ArrowLeftIcon className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Student Details
              </h1>
              <p className="text-sm text-gray-500">
                {student?.rollno ? `Roll No: ${student.rollno}` : ""}
              </p>
            </div>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => setFormVisible(true)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-150 shadow-xs flex items-center space-x-2 text-sm font-medium"
            >
              <span>Issue Materials</span>
            </button>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-xl shadow-xs overflow-hidden border border-gray-200">
          {/* Student Information Section */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center space-x-2">
                <IdentificationIcon className="h-5 w-5 text-indigo-500" />
                <span>Student Information</span>
              </h2>
              {edit ? (
                <button
                  onClick={handleEdit}
                  className="px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors duration-150 shadow-xs flex items-center space-x-2 text-sm font-medium"
                >
                  <PencilIcon className="h-4 w-4" />
                  <span>Edit</span>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={handleCancelEdit}
                    className="px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors duration-150 shadow-xs flex items-center space-x-2 text-sm font-medium"
                  >
                    <XMarkIcon className="h-4 w-4" />
                    <span>Cancel</span>
                  </button>
                  <button
                    type="submit"
                    form="student-form"
                    className="px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-150 shadow-xs flex items-center space-x-2 text-sm font-medium"
                  >
                    <CheckIcon className="h-4 w-4" />
                    <span>Save</span>
                  </button>
                </div>
              )}
            </div>

            <form
              id="student-form"
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-700 flex items-center space-x-2">
                  <AcademicCapIcon className="h-5 w-5 text-indigo-400" />
                  <span>Personal Details</span>
                </h3>
                <div className="space-y-4">
                  <div className="relative">
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      defaultValue={student?.name || ""}
                      disabled={edit}
                      className={`w-full pl-9 pr-4 py-2 rounded-lg border ${
                        edit
                          ? "bg-gray-50 text-gray-600 border-gray-200"
                          : "bg-white border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      } transition-all duration-150`}
                      required
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none mt-5">
                      <IdentificationIcon className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="rollno"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Roll Number
                    </label>
                    <input
                      id="rollno"
                      type="text"
                      name="rollno"
                      defaultValue={student?.rollno || ""}
                      disabled={edit}
                      className={`w-full pl-9 pr-4 py-2 rounded-lg border ${
                        edit
                          ? "bg-gray-50 text-gray-600 border-gray-200"
                          : "bg-white border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      } transition-all duration-150`}
                      required
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none mt-5">
                      <span className="text-gray-400 text-sm">#</span>
                    </div>
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="classname"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Class
                    </label>
                    <input
                      id="classname"
                      type="text"
                      name="classname"
                      defaultValue={student?.classname || ""}
                      disabled={edit}
                      className={`w-full pl-9 pr-4 py-2 rounded-lg border ${
                        edit
                          ? "bg-gray-50 text-gray-600 border-gray-200"
                          : "bg-white border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      } transition-all duration-150`}
                      required
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none mt-5">
                      <AcademicCapIcon className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="dob"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Date of Birth
                    </label>
                    <input
                      id="dob"
                      type="text"
                      name="dob"
                      defaultValue={student?.dob || ""}
                      disabled={edit}
                      className={`w-full pl-9 pr-4 py-2 rounded-lg border ${
                        edit
                          ? "bg-gray-50 text-gray-600 border-gray-200"
                          : "bg-white border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      } transition-all duration-150`}
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none mt-5">
                      <CakeIcon className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-700 flex items-center space-x-2">
                  <EnvelopeIcon className="h-5 w-5 text-indigo-400" />
                  <span>Contact & Financial Details</span>
                </h3>
                <div className="space-y-4">
                  <div className="relative">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      defaultValue={student?.email || ""}
                      disabled={edit}
                      className={`w-full pl-9 pr-4 py-2 rounded-lg border ${
                        edit
                          ? "bg-gray-50 text-gray-600 border-gray-200"
                          : "bg-white border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      } transition-all duration-150`}
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none mt-5">
                      <EnvelopeIcon className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      defaultValue={student?.contact || ""}
                      disabled={edit}
                      className={`w-full pl-9 pr-4 py-2 rounded-lg border ${
                        edit
                          ? "bg-gray-50 text-gray-600 border-gray-200"
                          : "bg-white border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      } transition-all duration-150`}
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none mt-5">
                      <PhoneIcon className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="fees"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Total Fees
                    </label>
                    <input
                      id="fees"
                      type="number"
                      name="fees"
                      defaultValue={student?.fees || 0}
                      disabled={edit}
                      className={`w-full pl-9 pr-4 py-2 rounded-lg border ${
                        edit
                          ? "bg-gray-50 text-gray-600 border-gray-200"
                          : "bg-white border-gray-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      } transition-all duration-150`}
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none mt-1">
                      <CurrencyRupeeIcon className="h-4 w-4 text-gray-400" />
                    </div>
                    <p
                      className={`mt-1 text-sm ${
                        financialDetails.isPaid
                          ? "text-red-600"
                          : "text-green-600"
                      }`}
                    >
                      {financialDetails.isPaid
                        ? `Outstanding balance: ₹${financialDetails?.remainingFees}`
                        : "All fees paid"}
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Issued Materials Section */}
          <div className="p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
              <h2 className="text-xl font-semibold text-gray-800">
                Issued Materials
              </h2>
              <div
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  financialDetails.isPaid
                    ? "bg-red-50 text-red-700"
                    : "bg-green-50 text-green-700"
                } flex items-center space-x-1`}
              >
                <CurrencyRupeeIcon className="h-4 w-4" />
                <span>
                  {financialDetails.isPaid
                    ? `Outstanding : ${financialDetails?.remainingFees}`
                    : `Balance : ${financialDetails?.remainingFees}`}
                </span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      #
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Item
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Qty
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {distribution.length > 0 ? (
                    distribution.map((item, index) => (
                      <tr
                        key={item._id || index}
                        className="hover:bg-gray-50 transition-colors duration-150"
                      >
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          {index + 1}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          {item?.book?.title || item?.note?.noteType || "-"}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          {item?.book ? "Book" : "Note"}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          {item?.quantity || 1}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 flex items-center">
                          <CurrencyRupeeIcon className="h-3 w-3 mr-0.5" />
                          {item?.price || 0}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          {item?.issueDate
                            ? new Date(item.issueDate).toLocaleDateString(
                                "en-IN"
                              )
                            : "-"}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() =>
                              handleReturn(item?.book?._id || item?.note?._id)
                            }
                            className="text-indigo-600 hover:text-indigo-800 p-1.5 rounded-md hover:bg-indigo-50 transition-colors duration-150"
                            title="Return item"
                          >
                            <ReplyIcon className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="7"
                        className="px-6 py-8 text-center text-sm text-gray-500"
                      >
                        No materials issued to this student
                      </td>
                    </tr>
                  )}
                </tbody>
                {distribution.length > 0 && (
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td
                        colSpan="3"
                        className="px-4 py-3 text-sm font-medium text-gray-900"
                      >
                        Total Issued
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        {distribution.reduce(
                          (sum, item) => sum + (item?.quantity || 0),
                          0
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 flex items-center">
                        <CurrencyRupeeIcon className="h-3 w-3 mr-0.5" />
                        {financialDetails?.totalIssuedAmount}
                      </td>
                      <td colSpan="2"></td>
                    </tr>
                    <tr>
                      <td
                        colSpan="3"
                        className="px-4 py-3 text-sm font-medium text-gray-900"
                      >
                        Student Fees
                      </td>
                      <td
                        colSpan="2"
                        className="px-4 py-3 text-sm font-medium text-gray-900 flex items-center"
                      >
                        <CurrencyRupeeIcon className="h-3 w-3 mr-0.5" />
                        {student?.fees || 0}
                      </td>
                      <td colSpan="2"></td>
                    </tr>
                    <tr
                      className={
                        financialDetails.isPaid ? "bg-red-50" : "bg-green-50"
                      }
                    >
                      <td colSpan="3" className="px-4 py-3 text-sm font-medium">
                        Payment Status
                      </td>
                      <td
                        colSpan="2"
                        className={`px-4 py-3 text-sm font-medium ${
                          financialDetails.isPaid
                            ? "text-red-600"
                            : "text-green-600"
                        } flex items-center`}
                      >
                        <CurrencyRupeeIcon className="h-3 w-3 mr-0.5" />
                        {financialDetails.isPaid
                          ? `Balance: ${financialDetails.remainingFees}`
                          : "Fully Paid"}
                      </td>
                      <td colSpan="2"></td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Issue Materials Modal */}
      {isFormVisible && (
        <div className="fixed inset-0 bg-white/50 backdrop-blur-sm flex justify-center items-center z-50 p-4 transition-opacity duration-200">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md max-h-[100vh] transform transition-all duration-200 scale-95 hover:scale-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Issue Materials
              </h3>
              <button
                onClick={() => setFormVisible(false)}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors duration-150"
              >
                <XMarkIcon className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <IssueForm
              cancel={setFormVisible}
              id={id}
              issue={form}
              onSuccess={fetchDetails}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDetails;
