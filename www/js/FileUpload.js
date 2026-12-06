/**
 * Hidden file input wrapper. Opens the file dialog, checks MIME type of the selected file
 * against the list of accepted types and passes the file to processing.
 * Subclasses override "processFile".
 */
class UploadFile {

    /**
     * Callback called before the file dialog is opened.
     *
     * @type {Function|undefined}
     */
    callbackOnStart;

    /**
     * Callback called after the file has been successfully loaded.
     *
     * @type {Function|undefined}
     */
    callbackOnLoad;

    /**
     * Callback called when the file type is not accepted or loading fails.
     *
     * @type {Function|undefined}
     */
    callbackOnError;

    /**
     * Hidden input element of type "file".
     *
     * @type {HTMLInputElement}
     */
    fileUpload;

    /**
     * List of acceptable MIME types of files. Empty list => accept all types.
     *
     * @type {string[]}
     */
    acceptMimeTypes = [];

    /**
     * Additional attributes for "onLoad".
     *
     * @type {array}
     */
    param = [];

    /**
     * Create file uploader.
     *
     * @param accept Mime/types accepted.
     * @param ext    Allowed file extension(s), zB. ".json" or ".jpg, .jpeg, .png".
     * @param params Additional attributes for input element.
     */
    constructor (accept, ext, params) {
        this.acceptMimeTypes = accept ?? [];
        const fu = document.createElement("input");
        fu.type = "file";
        fu.accept = ext;
        fu.style.display = "none";
        for (var i in params) {
            fu.setAttribute(i, params[i]);
        }
        fu.onchange = this.onChange.bind(this);
        this.fileUpload = fu;
    }

    /**
     * Register callback called after the file has been successfully loaded.
     *
     * @param callback Function (text, file, param).
     * @returns {UploadFile} This instance (fluent interface).
     */
    onLoad (callback) {
        this.callbackOnLoad = callback;
        return this;
    }

    /**
     * Register callback called before the file dialog is opened.
     *
     * @param callback Function without arguments.
     * @returns {UploadFile} This instance (fluent interface).
     */
    onStart (callback) {
        this.callbackOnStart = callback;
        return this;
    }

    /**
     * Register callback called when the file type is not accepted or loading fails.
     *
     * @param callback Function (error).
     * @returns {UploadFile} This instance (fluent interface).
     */
    onError (callback) {
        this.callbackOnError = callback;
        return this;
    }

    /**
     * Open the file dialog.
     *
     * @param param Additional parameter passed to the "onLoad" callback.
     */
    upload (param) {
        this.param = param;
        if (this.callbackOnStart) {
            this.callbackOnStart().bind(this);
        }
        this.fileUpload.click();
    }

    /**
     * Get extension of the file name (the part after the last dot).
     *
     * @param fileName Name of the file.
     * @returns {string} File extension without the dot.
     */
    static getFileExt (fileName) {
        const ext = fileName.split(".");
        return (
            ext.length
            ? ext.pop()
            : fileName
        );
    }

    /**
     * Handle file selection; checks that the MIME type of the file is in the list of accepted types
     * (exact match or wildcard like "image/*") and passes the file to processing.
     *
     * @param e Change event of the input element.
     * @throws Error When the MIME type of the file is not accepted.
     */
    onChange (e) {
        e.preventDefault();
        if (e.target.files.length < 1) {
            return;
        }
        const mimeType = e.target.files[0].type;
        const allowed = Array.isArray(this.acceptMimeTypes)
            ? this.acceptMimeTypes
            : [this.acceptMimeTypes];
        const isAccepted = allowed.some((accepted) => (
            accepted.endsWith("/*")
                ? mimeType.startsWith(accepted.slice(0, -1))
                : mimeType === accepted
        ));
        if (allowed.length > 0 && !isAccepted) {
            if (this.callbackOnError) {
                this.callbackOnError().bind(this);
            }
            throw Error(`File type mismatch; (${this.acceptMimeTypes}) expected, (${e.target.files[0].type}) get.`);
        } else {
            this.processFile(e.target.files[0]);//.bind(this);
        }
    }

    /**
     * Process the selected file. To be overridden in subclasses.
     *
     * @param file Selected File object.
     */
    processFile (file) {
    }
}

/**
 * File uploader which reads the selected file as text.
 */
class FileUploadText extends UploadFile {
    /**
     * Read the file as text and pass it to the "onLoad" callback (or report failure to "onError").
     *
     * @param file Selected File object.
     */
    processFile (file) {
        file.text()
            .then((text) => {
                if (this.callbackOnLoad) {
                    this.callbackOnLoad(text, file, this.param);
                }
            })
            .catch((e) => {
                if (this.callbackOnError) {
                    this.callbackOnError(e);
                }
            })
        ;
    }
}
