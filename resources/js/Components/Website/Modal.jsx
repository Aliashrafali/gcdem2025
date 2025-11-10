import { X } from "lucide-react";
import React, { forwardRef, useEffect } from "react";
import ReactDOM from "react-dom";

const Modal = forwardRef(({ isOpen, onClose, size, children, title }, ref) => {
    // if (!isOpen) return null;

    const sizeClasses = {
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        full: "w-full h-full",
    };

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    });

    // Modal content
    const modalContent = (
        <>
            {isOpen && (
                <div
                    ref={ref}
                    className="fixed inset-0 bg-gray-500 bg-opacity-75 
      top-0 left-0 right-0 bottom-0 z-50
      backdrop-blur-sm flex items-center justify-center"
                >
                    <div
                        className={`bg-white p-8 rounded-2xl w-full ${
                            sizeClasses[size] || "max-w-md"
                        }`}
                    >
                        <div className="flex justify-between items-start mb-3">
                        
                        
                            <h2 className="font-semibold leading-10 text-blue">
                                {title || "Modal Header"}
                            </h2>
                            <button
                                onClick={onClose}
                                className="text-gray-500 hover:text-gray-700 text-lg"
                            >
                            <X />
                            </button>
                        </div>
                        <div className="mb-4">{children}</div>
                        {/* <div className="flex justify-end">
                            <button
                                onClick={onClose}
                                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
                            >
                                Close
                            </button>
                        </div> */}
                    </div>
                </div>
            )}
        </>
    );

    // Render the modal content in the portal
    return ReactDOM.createPortal(modalContent, document.body);
});

export default Modal;
