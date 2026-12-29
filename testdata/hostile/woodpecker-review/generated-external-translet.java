import org.apache.xalan.xsltc.runtime.AbstractTranslet;
class Builder {
 void build(CtClass generated, Object templates, String source, byte[][] code) {
  generated.makeClassInitializer ( ) . insertBefore (source);
  Reflections.setFieldValue(templates, "_bytecodes", code);
 }
}
