#import <Foundation/Foundation.h>
#import <CoreVideo/CoreVideo.h>

#if __has_include(<BNBCameraOrientation.h>)
    #import <BNBCameraOrientation.h>
#else
    #import <BNBSdkCore/BNBCameraOrientation.h>
#endif

#if TARGET_OS_IOS
typedef CVOpenGLESTextureRef ogl_texture_t;
#else
typedef CVOpenGLTextureRef ogl_texture_t;
#endif

NS_ASSUME_NONNULL_BEGIN

/**
 * Container for image data designed for Banuba SDK.
 */
__attribute__((__visibility__("default")))
@interface BNBFullImageData : NSObject

/**
 * A method for initializing a new object.
 *
 * @param buffer is a pixel buffer stores an image in main memory.
 * @param cameraOrientation is an enum value of camera orientation. It presents camera orientation in degrees.
 * @param requireMirroring is responsible for mirroring image during rendering; if it is true image will be mirrored.
 * @param faceOrientation present the face orientation in degrees.
 * @param fieldOfView is a angle of field view in degrees.
 *
 * @return Returns initialized object of BNBFullImageData, or nil if an object coldn't be created for some reason.
 */
- (instancetype)init:(CVPixelBufferRef)buffer
    cameraOrientation:(BNBCameraOrientation)cameraOrientation
     requireMirroring:(BOOL)requireMirroring
      faceOrientation:(NSInteger)faceOrientation
          fieldOfView:(float)fieldOfView;

/**
 * A method for initializing a new object.
 *
 * @param cameraOrientation is an enum value of camera orientation. It presents camera orientation in degrees.
 * @param requireMirroring is responsible for mirroring image during rendering; if it is true image will be mirrored.
 * @param faceOrientation present the face orientation in degrees.
 * @param fieldOfView is a angle of field view in degrees.
 * @param texture an OpenGL texture reference that is linked to the pixel buffer.
 *
 * @return Returns initialized object of BNBFullImageData, or nil if an object coldn't be created for some reason.
 */
- (instancetype)init:(CVPixelBufferRef)buffer
    cameraOrientation:(BNBCameraOrientation)cameraOrientation
     requireMirroring:(BOOL)requireMirroring
      faceOrientation:(NSInteger)faceOrientation
          fieldOfView:(float)fieldOfView
              texture:(ogl_texture_t)texture;

/**
 * It is a readonly property representing width of image in pixels. If the buffer is not present, returns 0.
 */
@property(nonatomic, readonly) uint32_t width;
/**
 * It is a readonly property representing height of image in pixels. If the buffer is not present, returns 0.
 */
@property(nonatomic, readonly) uint32_t height;
/**
 * It is a readonly property representing filed of view in degrees.
 */
@property(nonatomic, readonly) float fieldOfView;
/**
 * It is a readonly property representing camera orientation in degrees as enum value.
 */
@property(nonatomic, readonly) BNBCameraOrientation cameraOrientation;
/**
 * It is a readonly property representing necessity of mirroring during rendering.
 */
@property(nonatomic, readonly) BOOL requireMirroring;
/**
 * It is a readonly property representing face orientation in degrees.
 */
@property(nonatomic, readonly) int faceOrientation;
/**
 * It is a readonly property representing a pixel buffer stores an images.
 */
@property(nonatomic, readonly) __nullable CVPixelBufferRef pixelBuffer;
/**
 * It is a readonly property representing OpenGL texture, linked with pixel buffer.
 */
@property(nonatomic, readonly) __nullable ogl_texture_t texture;

@end

NS_ASSUME_NONNULL_END
