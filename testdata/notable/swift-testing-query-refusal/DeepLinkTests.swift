import Foundation
import Testing
@testable import XbinCore

@Suite struct DeepLinkTests {
    @Test(arguments: [
        "https://ws1/c/apps/x", "xbin:", "xbin://", "xbin:///c/x", "xbin://ws1/c", "xbin://ws1/c/", "xbin://ws1/x/y",
        "xbin://ws1/term", "xbin://ws1/term/a/b", "xbin://ws1/agent/", "xbin://ws1/c/a//b", "xbin://ws1/c/a/../b",
        "xbin://ws1/c/./a", "xbin://enroll?c=abc", "xbin://enroll?u=https://x", "xbin://enroll?u=&c=x",
        "xbin://enroll?u=javascript:alert(1)&c=x", "xbin://enroll?u=ftp%3A%2F%2Fx&c=x",
        "xbin://enroll?u=https%3A%2F%2Fgood%40evil.com&c=x", "xbin://enroll?u=https%3A%2F%2Fx%2Fpath&c=x",
        "xbin://sso", "xbin://sso?ticket=", "xbin://sso?error=", "xbin://ws1/c/a%2Fb",
    ])
    func rejects(_ s: String) {
        #expect(throws: DeepLink.Invalid.self) { try DeepLink(string: s) }
    }

}
