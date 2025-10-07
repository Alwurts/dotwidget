import { Box } from "./box";
import { Button } from "./button";
import { Caption } from "./caption";
import { Card } from "./card";
import { Col } from "./col";
import { DatePicker } from "./datepicker";
import { Divider } from "./divider";
import { Form } from "./form";
import { Icon } from "./icon";
import { Image } from "./image";
import { Row } from "./row";
import { Select } from "./select";
import { Spacer } from "./spacer";
import { Text } from "./text";
import { Title } from "./title";

const WidgetComponents = {
	Button,
	Card,
	Col,
	Row,
	Form,
	Text,
	DatePicker,
	Spacer,
	Divider,
	Box,
	Icon,
	Title,
	Image,
	Caption,
	Select,
};

// Export for JSX parser compatibility
export default WidgetComponents;

// Export component map for JSON widget renderer
export { WidgetComponents };
