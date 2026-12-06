class UploadFile {

    callbackOnStart;

    callbackOnLoad;

    callbackOnError;

    fileUpload;

    // List of acceptable MIME types of files. Empty list => accept all types.
    acceptMimeTypes;

    // Additional parameter for "onLoad"
    param;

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

    onLoad (callback) {
        this.callbackOnLoad = callback;
        return this;
    }

    onStart (callback) {
        this.callbackOnStart = callback;
        return this;
    }

    onError (callback) {
        this.callbackOnError = callback;
        return this;
    }

    upload (param) {
        this.param = param;
        if (this.callbackOnStart) {
            this.callbackOnStart().bind(this);
        }
        this.fileUpload.click();
    }

    static getFileExt (fileName) {
        const ext = fileName.split(".");
        return (
            ext.length
            ? ext.pop()
            : fileName
        );
    }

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

    processFile (file) {
    }
}

class FileUploadText extends UploadFile {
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
