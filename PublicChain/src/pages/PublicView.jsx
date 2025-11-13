export default function PublicView() {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium mb-4">Public View</h3>
      <p className="text-sm text-gray-700">
        This portal is view-only for the public. No login required.
      </p>
      <div className="mt-4 text-gray-600">
        (Add public project lists or read-only data here.)
      </div>
    </div>
  );
}
