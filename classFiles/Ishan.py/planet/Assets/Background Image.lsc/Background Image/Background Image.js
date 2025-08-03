// -----JS CODE-----
// BackgroundImage.js
// Version: 1.0.0
// Event: Initialized
// Description: This custom component enables the application of a 
// segmented background image.

// @input int renderOrder
//@ui {"widget":"separator"}

// @ui {"widget": "group_start", "label": "Image"}
// @input Asset.Texture image {"label" : "Texture"}
// @input float imageAlpha = 1.0 {"widget":"slider", "min":0.0, "max":1.0, "step":0.01, "label": "Alpha"}
// @input Asset.Material material


// @input bool tiled = false
// @input int fillMode = 1 {"widget":"combobox", "values":[{"label":"Fit", "value":0}, {"label":"Fill", "value":1}, {"label":"Stretch", "value":2}],  "showIf":"tiled", "showIfValue":"false"}
// @ui {"widget": "group_start", "label": "Tiled Settings", "showIf":"tiled", "showIfValue":"true"}
// @input float tileDensity = 1.0 {"widget":"slider", "min":1.0, "max":20.0, "step":1.0}
// @input bool scrolling = false
// @input float scrollSpeedX = -0.2 {"widget":"slider", "min":-5.0, "max":5.0, "step":0.1, "showIf":"scrolling"}
// @input float scrollSpeedY = -0.2 {"widget":"slider", "min":-5.0, "max":5.0, "step":0.1, "showIf":"scrolling"}
// @ui {"widget": "group_end"}
// @ui {"widget": "group_end"}

// @input Asset.Texture deviceCameraTexture

//@ui {"widget":"separator"}
// @input bool advanced = false
// @ui {"widget": "group_start", "label": "Advanced", "showIf":"advanced"}
// @input Asset.Texture segmentationTexture
// @ui {"widget": "group_end"}

/**
 * @sceneObject sceneObject of the script
 * @postEffect post effect visual component
 * @lastKnownAspect vec2 - device aspect 
 * */
var sceneObject = script.getSceneObject();
var postEffect;
var lastKnownAspect;

/**
 * An array representing the different fill modes for the image stretch.
 * Corresponds to the StretchMode enumeration with options Fit, Fill, and Stretch.
 * @type {StretchMode[]}
 */
var fillModeEnums = [StretchMode.Fit, StretchMode.Fill, StretchMode.Stretch];


/**
 * @updateEvent to calculate aspect ratio on the first frame
 * @onDestroyEvent to handle component destruction
 */
var updateEvent = script.createEvent("UpdateEvent");
script.createEvent("OnDestroyEvent").bind(onDestroy);
updateEvent.bind(onUpdate);

function onUpdate(eventData){

    var deviceAspect = script.deviceCameraTexture.control.getAspect();
    
    if (lastKnownAspect === undefined || deviceAspect !== lastKnownAspect) {
        lastKnownAspect = deviceAspect;
    }
    setAspectImage(lastKnownAspect);      
    updateEvent.enabled = false;
}

function onDestroy(){
    if (!isNull(postEffect)){
        postEffect.destroy();
    }
}


/**
 * @function setBackgroundImage
 * Assign material and textures to the post effect
 */
function setBackgroundImage(texture){
    postEffect.mainMaterial.mainPass.baseTex = texture;
    postEffect.mainMaterial.mainPass.baseColor = new vec4(1.0, 1.0, 1.0, script.imageAlpha);
    
    // Check if advanced mode is enabled
    if (script.advanced) {
        // Ensure segmentation texture is set in advanced mode
        if (!script.segmentationTexture) {
            print("Background Background, ERROR: Make sure to set the segmentation texture");
            return;
        }
        // Apply the segmentation texture to the opacity texture of the main material's main pass
        postEffect.mainMaterial.mainPass.opacityTex = script.segmentationTexture;
    }
    
}


/**
 * @function uvFromStretchMode
 * @param {StretchMode} stretchMode - The stretch mode to be applied (Fit, Fill, or Stretch).
 * @param {number} imageAspect - The aspect ratio of the image.
 * @param {number} deviceAspect - The aspect ratio of the device screen.
 * @returns {vec2} - The calculated UV scale values based on the specified stretch mode.
 */

function uvFromStretchMode(stretchMode, imageAspect, deviceAspect) {
    var uv = new vec2(1.0, 1.0);
    switch (stretchMode) {
        case StretchMode.Fit:
            // Fit mode: Adjust UV to maintain the aspect ratio of the image
            if (imageAspect > deviceAspect) {
                uv.x = 1;
                uv.y = script.image.control.getAspect() / deviceAspect;
                // Set UV scale and offset for vertical fit
                postEffect.mainMaterial.mainPass.uv2Scale = uv;
                postEffect.mainMaterial.mainPass.uv2Offset = new vec2(0, 0.5 - uv.y / 2.0);
            } else if (script.image.control.getAspect() < deviceAspect) {
                uv.x = deviceAspect / script.image.control.getAspect();
                uv.y = 1;
                // Set UV scale and offset for horizontal fit
                postEffect.mainMaterial.mainPass.uv2Scale = uv;
                postEffect.mainMaterial.mainPass.uv2Offset = new vec2(0.5 - uv.x / 2.0, 0);
            }
            break;
        
        case StretchMode.Fill:
            // Fill mode: Adjust UV to cover the entire screen, possibly cropping the image
            if (imageAspect > deviceAspect) {
                uv.x = deviceAspect / imageAspect;
                uv.y = 1;
            } else {
                uv.x = 1;
                uv.y = deviceAspect / imageAspect;
            }
            // Set UV scale and offset for fill mode
            postEffect.mainMaterial.mainPass.uv2Scale = uv;
            postEffect.mainMaterial.mainPass.uv2Offset = new vec2(0.5 - uv.x / 2.0, 0.5 - uv.y / 2.0);
            break;
        
        case StretchMode.Stretch:
            // Stretch mode: Stretch the image to fit the screen without maintaining aspect ratio
            // Set UV scale and offset for stretch mode
            uv.x = 1;
            uv.y = 1;
            postEffect.mainMaterial.mainPass.uv2Scale = uv;
            postEffect.mainMaterial.mainPass.uv2Offset = new vec2(0, 0);
            break;
    }
    return uv;
}



/**
 * @function setAspectImage 
 * @param {vec2 deviceAspect} deviceAspect 
 * Configer tile image based on device aspect
 */

function setAspectImage(deviceAspect) {
    // Assign the image texture to the materialdeviceAspect
    var imageAspect = script.image.control.getAspect();
    
    if(script.tiled){
        // Set the texture wrapping mode to Repeat
        postEffect.mainMaterial.mainPass.samplers.baseTex.wrap = WrapMode.Repeat;
        // Set the scale for UV mapping
        postEffect.mainMaterial.mainPass.uv2Scale = new vec2(script.tileDensity * deviceAspect, script.tileDensity * imageAspect);
            // Configure scrolling if enabled
        if (script.scrolling) {
            postEffect.mainMaterial.mainPass.uv2EnableAnimation = true;
            postEffect.mainMaterial.mainPass.uv2Offset = new vec2(script.scrollSpeedX, script.scrollSpeedY);
        } else {
            postEffect.mainMaterial.mainPass.uv2EnableAnimation = false;
            postEffect.mainMaterial.mainPass.uv2Offset = new vec2(-script.tileDensity * deviceAspect / 2.0, 0.0);
        }
    }else{
        postEffect.mainMaterial.mainPass.samplers.baseTex.wrap = WrapMode.ClampToBorder;
        uvFromStretchMode(fillModeEnums[script.fillMode],imageAspect,lastKnownAspect);
    }

}


/**
 * Initilize function
 */
function init(){   
    // Create a PostEffectVisual component
    postEffect = script.sceneObject.createComponent("Component.PostEffectVisual");
    
    // Set render order to ensure correct layering
    postEffect.setRenderOrder(script.renderOrder)
    
    // Clone the provided material to the postEffect's main material to ensure unique instance modifications
    postEffect.mainMaterial = script.material.clone();

    // Check if an image texture is set, if not, log an error
    if (!script.image){
        print("BackgroundImage, ERROR: No image texture set");
        return; // Early return if no image is set
    }
    setBackgroundImage(script.image);
}


init();

//public api 
script.setBackgroundImage = setBackgroundImage;